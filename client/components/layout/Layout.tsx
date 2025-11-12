import { Header } from "./Header";
import { Footer } from "./Footer";
import { AdBanner } from "@/components/common/AdBanner";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex flex-col">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-0 h-80 w-80 blur-3xl opacity-30 bg-brand-gradient rounded-full" />
        <div className="absolute bottom-0 -left-20 h-72 w-72 blur-3xl opacity-20 bg-brand-gradient rounded-full" />
      </div>
      <Header />
      <main className="flex-1">{children}</main>
      <div className="container"><AdBanner className="my-4" /></div>
      <Footer />
    </div>
  );
}
