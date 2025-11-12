import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "en" | "pt" | "es";

const MESSAGES: Record<Locale, Record<string, string>> = {
  en: {
    brand: "PDFly",
    nav_tools: "Tools",
    nav_premium: "Premium",
    nav_dashboard: "Dashboard",
    cta_signin: "Sign in",
    hero_title: "Smarter PDFs. Instantly.",
    hero_sub: "AI-powered tools to merge, split, compress, convert, sign, and chat with your documents — fast, secure, and multilingual.",
    hero_drop: "Drag & drop files here or",
    hero_browse: "browse",
    hero_disclaimer: "Encrypted uploads. Files auto-delete after 24h.",
    section_free: "Free Tools",
    section_premium: "Premium Suite",
    free_merge: "Merge PDFs",
    free_split: "Split PDFs",
    free_compress: "Compress PDF",
    free_convert: "Convert to/from PDF",
    free_rotate: "Rotate & Organize",
    free_protect: "Protect with password",
    free_ocr: "Basic OCR",
    premium_proof: "AI Proofreader",
    premium_chat: "Smart Chat with Document",
    premium_convert: "Advanced Converter",
    premium_generate: "Document Generator",
    premium_templates: "Professional Templates",
    premium_sign: "Legal eSignature",
    premium_encrypt: "Advanced Encryption",
    premium_print: "Smart Print Preview",
    premium_api: "PDFly API (Business)",
    cta_try_free: "Try free tools",
    cta_go_premium: "Go Premium — $2.99/mo",
    beta: "Beta",
    placeholder_title: "Coming soon",
    placeholder_desc: "This page is under active development. Tell us what you'd like to build next!",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
    cookies: "Cookie Preferences",
    language: "Language",
    theme: "Theme",
  },
  pt: {
    brand: "PDFly",
    nav_tools: "Ferramentas",
    nav_premium: "Premium",
    nav_dashboard: "Painel",
    cta_signin: "Entrar",
    hero_title: "PDFs mais inteligentes. Instante.",
    hero_sub: "Ferramentas com IA para unir, dividir, comprimir, converter, assinar e conversar com seus documentos — rápido, seguro e multilíngue.",
    hero_drop: "Arraste e solte os arquivos aqui ou",
    hero_browse: "procure",
    hero_disclaimer: "Uploads criptografados. Arquivos são apagados após 24h.",
    section_free: "Ferramentas grátis",
    section_premium: "Suite Premium",
    free_merge: "Unir PDFs",
    free_split: "Dividir PDFs",
    free_compress: "Comprimir PDF",
    free_convert: "Converter para/de PDF",
    free_rotate: "Girar e organizar",
    free_protect: "Proteger com senha",
    free_ocr: "OCR básico",
    premium_proof: "Revisor com IA",
    premium_chat: "Chat inteligente com o documento",
    premium_convert: "Conversor avançado",
    premium_generate: "Gerador de documentos",
    premium_templates: "Modelos profissionais",
    premium_sign: "Assinatura legal",
    premium_encrypt: "Criptografia avançada",
    premium_print: "Prévia de impressão inteligente",
    premium_api: "PDFly API (Empresas)",
    cta_try_free: "Experimentar grátis",
    cta_go_premium: "Assinar Premium — $2,99/mês",
    beta: "Beta",
    placeholder_title: "Em breve",
    placeholder_desc: "Esta página está em desenvolvimento. Diga-nos o que você quer construir!",
    privacy: "Política de Privacidade",
    terms: "Termos de Serviço",
    cookies: "Preferências de Cookies",
    language: "Idioma",
    theme: "Tema",
  },
  es: {
    brand: "PDFly",
    nav_tools: "Herramientas",
    nav_premium: "Premium",
    nav_dashboard: "Panel",
    cta_signin: "Iniciar sesión",
    hero_title: "PDFs más inteligentes. Al instante.",
    hero_sub: "Herramientas con IA para unir, dividir, comprimir, convertir, firmar y chatear con tus documentos — rápido, seguro y multilingüe.",
    hero_drop: "Arrastra y suelta archivos aquí o",
    hero_browse: "explora",
    hero_disclaimer: "Cargas cifradas. Archivos se eliminan a las 24h.",
    section_free: "Herramientas gratis",
    section_premium: "Suite Premium",
    free_merge: "Unir PDFs",
    free_split: "Dividir PDFs",
    free_compress: "Comprimir PDF",
    free_convert: "Convertir a/desde PDF",
    free_rotate: "Rotar y organizar",
    free_protect: "Proteger con contraseña",
    free_ocr: "OCR básico",
    premium_proof: "Corrector con IA",
    premium_chat: "Chat inteligente con documento",
    premium_convert: "Convertidor avanzado",
    premium_generate: "Generador de documentos",
    premium_templates: "Plantillas profesionales",
    premium_sign: "Firma legal",
    premium_encrypt: "Cifrado avanzado",
    premium_print: "Vista previa de impresión",
    premium_api: "PDFly API (Empresas)",
    cta_try_free: "Probar gratis",
    cta_go_premium: "Hazte Premium — $2.99/mes",
    beta: "Beta",
    placeholder_title: "Muy pronto",
    placeholder_desc: "Esta página está en desarrollo. ¡Cuéntanos qué quieres construir!",
    privacy: "Política de Privacidad",
    terms: "Términos de Servicio",
    cookies: "Preferencias de Cookies",
    language: "Idioma",
    theme: "Tema",
  },
};

interface I18nContextValue {
  locale: Locale;
  t: (key: string) => string;
  setLocale: (locale: Locale) => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => {
    const fromStorage = localStorage.getItem("pdfl_locale") as Locale | null;
    return fromStorage ?? "en";
  });

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("pdfl_locale", l);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const t = useCallback(
    (key: string) => MESSAGES[locale]?.[key] ?? MESSAGES.en[key] ?? key,
    [locale]
  );

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
