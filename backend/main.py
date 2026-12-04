import hashlib
import os
import re
import secrets
import sqlite3
import time
from contextlib import asynccontextmanager, closing
from pathlib import Path
from typing import Annotated, Literal

from fastapi import Cookie, FastAPI, HTTPException, Request, Response
from pydantic import BaseModel, Field, field_validator

SESSION_COOKIE = "hatch_session"
SESSION_SECONDS = 7 * 24 * 60 * 60
DEFAULT_DATABASE = Path(__file__).with_name("hatch.sqlite3")


def connect() -> sqlite3.Connection:
    connection = sqlite3.connect(os.environ.get("HATCH_AUTH_DB", DEFAULT_DATABASE))
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    return connection


@asynccontextmanager
async def lifespan(_app: FastAPI):
    with closing(connect()) as db, db:
        db.executescript(
            """
            CREATE TABLE IF NOT EXISTS accounts (
                id INTEGER PRIMARY KEY,
                name TEXT NOT NULL,
                email TEXT NOT NULL UNIQUE,
                salt BLOB NOT NULL,
                password_hash BLOB NOT NULL
            );
            CREATE TABLE IF NOT EXISTS sessions (
                token_hash BLOB PRIMARY KEY,
                account_id INTEGER NOT NULL REFERENCES accounts(id),
                expires INTEGER NOT NULL
            );
            CREATE INDEX IF NOT EXISTS sessions_expires ON sessions(expires);
            """
        )
    yield


app = FastAPI(title="Hatch API", lifespan=lifespan)


class LoginDetails(BaseModel):
    email: str = Field(max_length=254)
    password: str = Field(min_length=1, max_length=128)

    @field_validator("email")
    @classmethod
    def normalize_email(cls, address: str) -> str:
        address = address.strip().lower()
        if not re.fullmatch(r"[^\s@]+@[^\s@]+\.[^\s@]+", address):
            raise ValueError("Enter a valid email address.")
        return address


class SignupDetails(LoginDetails):
    name: str = Field(min_length=1, max_length=80)
    password: str = Field(min_length=12, max_length=128)

    @field_validator("name", mode="before")
    @classmethod
    def trim_name(cls, name):
        return name.strip() if isinstance(name, str) else name


def password_hash(password: str, salt: bytes) -> bytes:
    return hashlib.scrypt(password.encode(), salt=salt, n=32768, r=8, p=1,
                          maxmem=64 * 1024 * 1024)


def token_hash(token: str) -> bytes:
    return hashlib.sha256(token.encode()).digest()


def start_session(
    db: sqlite3.Connection, account_id: int, request: Request, response: Response
) -> None:
    token = secrets.token_urlsafe(32)
    now = int(time.time())
    old_token = request.cookies.get(SESSION_COOKIE)
    if old_token:
        db.execute("DELETE FROM sessions WHERE token_hash = ?", (token_hash(old_token),))
    db.execute("DELETE FROM sessions WHERE expires <= ?", (now,))
    db.execute(
        "INSERT INTO sessions VALUES (?, ?, ?)",
        (token_hash(token), account_id, now + SESSION_SECONDS),
    )
    response.set_cookie(
        SESSION_COOKIE,
        token,
        max_age=SESSION_SECONDS,
        httponly=True,
        secure=request.url.scheme == "https",
        samesite="lax",
    )
    response.headers["Cache-Control"] = "no-store"


@app.get("/api/health")
def health() -> dict[str, Literal["ok"]]:
    return {"status": "ok"}


@app.post("/api/auth/signup", status_code=201)
def signup(details: SignupDetails, request: Request, response: Response):
    salt = secrets.token_bytes(16)
    digest = password_hash(details.password, salt)
    with closing(connect()) as db, db:
        account = db.execute(
            """
            INSERT INTO accounts (name, email, salt, password_hash)
            VALUES (?, ?, ?, ?) ON CONFLICT(email) DO NOTHING RETURNING id
            """,
            (details.name, details.email, salt, digest),
        ).fetchone()
        if account is None:
            raise HTTPException(409, "An account already exists for that email.")
        start_session(db, account["id"], request, response)
    return {"name": details.name}


@app.post("/api/auth/login")
def login(details: LoginDetails, request: Request, response: Response):
    with closing(connect()) as db, db:
        account = db.execute(
            "SELECT id, name, salt, password_hash FROM accounts WHERE email = ?",
            (details.email,),
        ).fetchone()
        digest = password_hash(details.password, account["salt"] if account else bytes(16))
        if not account or not secrets.compare_digest(digest, account["password_hash"]):
            raise HTTPException(401, "Email or password is incorrect.")
        start_session(db, account["id"], request, response)
    return {"name": account["name"]}


@app.get("/api/auth/session")
def session(
    response: Response,
    hatch_session: Annotated[str | None, Cookie()] = None,
):
    if hatch_session:
        with closing(connect()) as db:
            account = db.execute(
                """
                SELECT accounts.id, accounts.name FROM sessions
                JOIN accounts ON accounts.id = sessions.account_id
                WHERE token_hash = ? AND expires > ?
                """,
                (token_hash(hatch_session), int(time.time())),
            ).fetchone()
            if account:
                response.headers["Cache-Control"] = "no-store"
                return {"id": account["id"], "name": account["name"]}
    raise HTTPException(401, "Log in to continue.", headers={"Cache-Control": "no-store"})


@app.post("/api/auth/logout", status_code=204)
def logout(request: Request, response: Response) -> None:
    token = request.cookies.get(SESSION_COOKIE)
    if token:
        with closing(connect()) as db, db:
            db.execute("DELETE FROM sessions WHERE token_hash = ?", (token_hash(token),))
    response.delete_cookie(
        SESSION_COOKIE,
        httponly=True,
        secure=request.url.scheme == "https",
        samesite="lax",
    )
    response.headers["Cache-Control"] = "no-store"
