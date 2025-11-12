import { useI18n, Locale } from "@/i18n";

export function LanguageSwitcher() {
  const { locale, setLocale } = useI18n();
  return (
    <select
      aria-label="Language switcher"
      value={locale}
      onChange={(e) => setLocale(e.target.value as Locale)}
      className="bg-transparent border border-border rounded-md px-2 py-1 text-sm hover:bg-accent focus:outline-none focus:ring-2 focus:ring-ring"
    >
      <option value="en">EN</option>
      <option value="pt">PT</option>
      <option value="es">ES</option>
    </select>
  );
}
