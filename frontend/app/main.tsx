import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Home from "./page";
import { LoginPage } from "./login/page";
import { SignupPage } from "./signup/page";
import "./globals.css";

const pathname = window.location.pathname.replace(/\/$/, "");
const legacyMode =
  pathname === "/account"
    ? new URLSearchParams(window.location.search).get("mode")
    : null;

if (pathname === "/account") {
  window.location.replace(legacyMode === "login" ? "/login" : "/signup");
} else {
  const Page =
    pathname === "/login"
      ? LoginPage
      : pathname === "/signup"
        ? SignupPage
        : Home;

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Page />
    </StrictMode>,
  );
}
