import { Link, NavLink, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/common/ThemeToggle";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { useI18n } from "@/i18n";

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2 group">
      <span className="relative inline-flex h-8 w-8 items-center justify-center">
        <svg viewBox="0 0 64 64" className="h-8 w-8">
          <defs>
            <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0%" stopColor="#1C1F4A" />
              <stop offset="100%" stopColor="#7A2DF9" />
            </linearGradient>
          </defs>
          <path fill="url(#g)" d="M8 14c0-3 3-6 6-6h26l10 10v28c0 3-3 6-6 6H14c-3 0-6-3-6-6V14z"/>
          <path fill="#fff" fillOpacity="0.9" d="M40 8v10c0 2 2 4 4 4h10"/>
          <path fill="#fff" d="M17 25h22a2 2 0 0 1 0 4H17a2 2 0 0 1 0-4zm0 8h22a2 2 0 0 1 0 4H17a2 2 0 0 1 0-4zm0 8h16a2 2 0 0 1 0 4H17a2 2 0 0 1 0-4z"/>
        </svg>
      </span>
      <span className="font-display text-xl tracking-tight">PDFly</span>
    </Link>
  );
}

export function Header() {
  const { t } = useI18n();
  const location = useLocation();
  const isActive = (to: string) => (location.pathname === to ? "text-foreground" : "text-muted-foreground hover:text-foreground");

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/70 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <Logo />
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <NavLink to="/tools" className={() => isActive("/tools")}>{t("nav_tools")}</NavLink>
          <NavLink to="/premium" className={() => isActive("/premium")}>{t("nav_premium")}</NavLink>
          <NavLink to="/dashboard" className={() => isActive("/dashboard")}>{t("nav_dashboard")}</NavLink>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
          <Button asChild className="hidden sm:inline-flex">
            <Link to="/dashboard">{t("cta_signin")}</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
