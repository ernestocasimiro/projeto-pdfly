import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n";
import { Link } from "react-router-dom";

export default function PlaceholderPage({ title, description }: { title?: string; description?: string }) {
  const { t } = useI18n();
  return (
    <Layout>
      <section className="container py-24 text-center">
        <h1 className="text-4xl font-heading text-brand-gradient">{title ?? t("placeholder_title")}</h1>
        <p className="mt-3 text-muted-foreground max-w-xl mx-auto">{description ?? t("placeholder_desc")}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button asChild>
            <Link to="/">Home</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/tools">{t("nav_tools")}</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link to="/tools/merge">Abrir Mesclar PDFs</Link>
          </Button>
        </div>
      </section>
    </Layout>
  );
}
