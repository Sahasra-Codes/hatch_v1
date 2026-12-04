import { Egg, Sparkles } from "lucide-react";
import { accountLinks } from "@/lib/site-content";

import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="site-header container">
      <a href="#top" className="header-brand" aria-label="Hatch home">
        <span className="header-brand-icon" aria-hidden="true">
          <Egg size={22} />
          <Sparkles size={11} />
        </span>
        Hatch
      </a>
      <nav className="header-nav" aria-label="Explore Hatch">
        <a href="#why-hatch">How it works</a>
        <a href="#community">Community</a>
      </nav>
      <nav className="header-actions" aria-label="Account and preferences">
        <ThemeToggle />
        <a href={accountLinks.login}>Log in</a>
        <a className="button header-cta" href={accountLinks.signup}>
          Sign up
        </a>
      </nav>
    </header>
  );
}
