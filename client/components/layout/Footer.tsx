import { Link } from "react-router-dom";
import { useI18n } from "@/i18n";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t mt-16">
      <div className="container py-10 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} PDFly. All rights reserved.</p>
        <nav className="flex items-center gap-6 text-sm text-muted-foreground">
          <Link to="/privacy" className="hover:text-foreground">{t("privacy")}</Link>
          <Link to="/terms" className="hover:text-foreground">{t("terms")}</Link>
          <Link to="/cookies" className="hover:text-foreground">{t("cookies")}</Link>
        </nav>
      </div>
    </footer>
  );
}
