import React, { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Files, Scissors, Shrink, ArrowLeftRight, Shield, RotateCw, Type, MessageSquare, Brain, Signature, Lock, Printer, Network } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { useI18n } from "@/i18n";
import { toast } from "sonner";

export default function Index() {
  const { t } = useI18n();
  const [isDragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);

  const onDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    const files = Array.from(e.dataTransfer.files);
    if (files.length) {
      const names = files.map((f) => f.name).join(", ");
      toast.success(`${files.length} file(s) ready: ${names}`);
    }
  }, []);

  const prevent = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const freeTools = useMemo(() => ([
    { icon: <Files className="h-5 w-5" />, label: t("free_merge") },
    { icon: <Scissors className="h-5 w-5" />, label: t("free_split") },
    { icon: <Shrink className="h-5 w-5" />, label: t("free_compress") },
    { icon: <ArrowLeftRight className="h-5 w-5" />, label: t("free_convert") },
    { icon: <RotateCw className="h-5 w-5" />, label: t("free_rotate") },
    { icon: <Shield className="h-5 w-5" />, label: t("free_protect") },
    { icon: <Type className="h-5 w-5" />, label: t("free_ocr") },
  ]), [t]);

  const premiumTools = useMemo(() => ([
    { icon: <Brain className="h-5 w-5" />, label: t("premium_proof") },
    { icon: <MessageSquare className="h-5 w-5" />, label: t("premium_chat") },
    { icon: <ArrowLeftRight className="h-5 w-5" />, label: t("premium_convert") },
    { icon: <Files className="h-5 w-5" />, label: t("premium_generate") },
    { icon: <Network className="h-5 w-5" />, label: t("premium_api") },
    { icon: <Signature className="h-5 w-5" />, label: t("premium_sign") },
    { icon: <Lock className="h-5 w-5" />, label: t("premium_encrypt") },
    { icon: <Printer className="h-5 w-5" />, label: t("premium_print") },
  ]), [t]);

  return (
    <Layout>
      <section className="container pt-16 pb-8">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <Badge className="mb-4 bg-primary/15 text-primary border-primary/20">{t("beta")}</Badge>
            <h1 className="font-display text-5xl sm:text-6xl leading-tight tracking-tight">
              <span className="text-brand-gradient">{t("hero_title")}</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground max-w-xl">{t("hero_sub")}</p>
            <div className="mt-6 flex items-center gap-3">
              <Button asChild className="shadow-lg">
                <Link to="/tools">{t("cta_try_free")}</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/premium">{t("nav_premium")}</Link>
              </Button>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">{t("hero_disclaimer")}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div
              onDragEnter={(e) => { prevent(e); setDragging(true); }}
              onDragOver={prevent}
              onDragLeave={(e) => { prevent(e); setDragging(false); }}
              onDrop={onDrop}
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
              className={`relative rounded-2xl border bg-card/70 p-6 sm:p-10 shadow-xl ${isDragging ? "ring-2 ring-primary" : ""}`}
            >
              <div className="pointer-events-none absolute inset-0 rounded-2xl bg-brand-gradient opacity-10" />
              <div className="relative z-10 flex flex-col items-center text-center">
                <div className="rounded-full border bg-secondary px-3 py-1 text-xs text-secondary-foreground">
                  {t("section_free")}
                </div>
                <h2 className="mt-3 text-2xl font-heading">{t("hero_drop")} <span className="underline decoration-primary decoration-2 underline-offset-4">{t("hero_browse")}</span></h2>
                <input
                  type="file"
                  multiple
                  accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.jpeg,.png"
                  onChange={(e) => {
                    const files = Array.from(e.target.files ?? []);
                    if (files.length) toast.success(`${files.length} file(s) ready: ${files.map(f=>f.name).join(", ")}`);
                  }}
                  className="sr-only"
                  id="file-input"
                />
                <label htmlFor="file-input" className="mt-4">
                  <Button variant="secondary">{t("cta_try_free")}</Button>
                </label>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container py-8">
        <h3 className="mb-6 text-sm font-medium tracking-widest text-muted-foreground">{t("section_free").toUpperCase()}</h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {freeTools.map((tool) => (
            <Card key={tool.label} className="hover:border-primary/40 transition-colors">
              <CardContent className="flex items-center gap-3 p-5">
                <div className="rounded-md bg-primary/10 text-primary p-2">{tool.icon}</div>
                <div className="font-medium">{tool.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="container">
          <div className="rounded-3xl bg-brand-gradient p-1 shadow-2xl">
            <div className="rounded-[22px] bg-background/80 p-6 sm:p-10">
              <div className="flex flex-col lg:flex-row items-center gap-8">
                <div className="lg:w-1/2">
                  <h3 className="text-3xl sm:text-4xl font-heading">{t("section_premium")}</h3>
                  <p className="mt-2 text-muted-foreground max-w-prose">Unlock AI proofreading, chat with documents, advanced conversions, legal eSignature, encryption, and more — engineered for pros and teams.</p>
                  <div className="mt-4 flex items-center gap-3">
                    <Button asChild className="shadow-lg">
                      <Link to="/premium">{t("cta_go_premium")}</Link>
                    </Button>
                    <Badge className="bg-primary/20 text-primary border-primary/30">{t("beta")}</Badge>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 lg:w-1/2 w-full">
                  {premiumTools.map((tool) => (
                    <div key={tool.label} className="rounded-xl border bg-background/60 p-4 text-sm flex items-center gap-2">
                      <span className="text-primary">{tool.icon}</span>
                      {tool.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}