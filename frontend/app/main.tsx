import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Home from "./page";
import { LoginPage } from "./login/page";
import { SignupPage } from "./signup/page";
import { DashboardPage } from "./dashboard/page";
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
        : pathname === "/dashboard"
          ? DashboardPage
          : Home;

  if (Page === DashboardPage) document.title = "Dashboard | Hatch";

  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Page />
    </StrictMode>,
  );
}
