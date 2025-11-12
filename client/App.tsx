import "./global.css";

import React, { Suspense, lazy } from "react";
import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import PlaceholderPage from "@/components/common/PlaceholderPage";
import { I18nProvider } from "@/i18n";

// ✅ Lazy load da página "Merge" — com fallback se o arquivo não existir
const MergePage = lazy(async () => {
  try {
    const newLocal = "./pages/tools/Merge";
    return await import(newLocal);
  } catch (err) {
    console.warn("⚠️ Merge.tsx não encontrado, carregando placeholder.");
    return {
      default: () => (
        <PlaceholderPage
          title="Merge PDFs"
          description="Combine vários PDFs num só arquivo. (Em desenvolvimento)"
        />
      ),
    };
  }
});

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider attribute="class">
      <I18nProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route
                path="/tools"
                element={
                  <PlaceholderPage
                    title="Tools"
                    description="Access free PDF tools: merge, split, compress, convert and more."
                  />
                }
              />
              <Route
                path="/tools/merge"
                element={
                  <Suspense fallback={<div className="p-8">Loading tool...</div>}>
                    <MergePage />
                  </Suspense>
                }
              />
              <Route
                path="/premium"
                element={
                  <PlaceholderPage
                    title="Premium"
                    description="Premium features: AI proofreading, Smart Chat, eSignature, advanced conversions and enterprise APIs."
                  />
                }
              />
              <Route
                path="/dashboard"
                element={
                  <PlaceholderPage
                    title="Dashboard"
                    description="Your files, subscriptions, and account settings."
                  />
                }
              />
              <Route
                path="/privacy"
                element={
                  <PlaceholderPage
                    title="Privacy Policy"
                    description="PDFly privacy policy and data protection details."
                  />
                }
              />
              <Route
                path="/terms"
                element={
                  <PlaceholderPage
                    title="Terms of Service"
                    description="Terms of service for using PDFly."
                  />
                }
              />
              <Route
                path="/cookies"
                element={
                  <PlaceholderPage
                    title="Cookie Preferences"
                    description="Manage cookie consent and preferences."
                  />
                }
              />
              {/* Catch-all route */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </I18nProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

// Garantir o container root
let container = document.getElementById("root");
if (!container) {
  console.warn("#root container not found in DOM — creating one dynamically.");
  container = document.createElement("div");
  container.id = "root";
  document.body.appendChild(container);
}
const containerEl = container as HTMLElement;

// Reutilizar root em caso de HMR
let root: import("react-dom/client").Root | undefined = (window as any).__PDFLY_ROOT;

if (import.meta.hot) {
  if (!root) {
    root = import.meta.hot.data.root as import("react-dom/client").Root | undefined;
  }
  if (!root) {
    root = createRoot(containerEl);
  }

  (window as any).__PDFLY_ROOT = root;
  root.render(<App />);

  import.meta.hot.dispose((data) => {
    data.root = root;
  });
} else {
  if (!(window as any).__PDFLY_ROOT) {
    (window as any).__PDFLY_ROOT = createRoot(containerEl);
  }
  (window as any).__PDFLY_ROOT.render(<App />);
}

export default App;
