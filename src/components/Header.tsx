"use client";

import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { useTranslations } from "next-intl";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import ReactCountryFlag from "react-country-flag";

const menuItems = [
  { key: "home", href: "/" },
  { key: "jobs", href: "/jobs" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const locales = ["ru", "en", "pl"] as const;
type Locale = (typeof locales)[number];

// Маппинг языков для отображения
const languageConfig = {
  ru: { flag: "RU", label: "Русский" },
  en: { flag: "GB", label: "English" },
  pl: { flag: "PL", label: "Polski" },
};

export function Header() {
  const t = useTranslations("header");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  // Получаем текущий язык (защита от undefined)
  const currentLocale = (locale as Locale) || "ru";
  const currentLanguage = languageConfig[currentLocale];

  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white font-bold">
            A
          </div>
          <div>
            <div className="font-bold">Akor</div>
            <div className="text-xs text-muted-foreground">Job Agency</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {menuItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={
                  isActive
                    ? "font-semibold text-primary"
                    : "text-muted-foreground transition hover:text-foreground"
                }
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <Select
              value={currentLocale}
              onValueChange={(value) =>
                router.replace(pathname, { locale: value as Locale })
              }
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue>
                  <span className="flex items-center gap-2">
                    <ReactCountryFlag
                      countryCode={currentLanguage.flag}
                      svg
                      style={{ width: "20px", height: "15px" }}
                    />
                    {currentLanguage.label}
                  </span>
                </SelectValue>
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="ru">
                  <span className="flex items-center gap-2">
                    <ReactCountryFlag countryCode="RU" svg />
                    Русский
                  </span>
                </SelectItem>
                <SelectItem value="en">
                  <span className="flex items-center gap-2">
                    <ReactCountryFlag countryCode="GB" svg />
                    English
                  </span>
                </SelectItem>
                <SelectItem value="pl">
                  <span className="flex items-center gap-2">
                    <ReactCountryFlag countryCode="PL" svg />
                    Polski
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Link
            href="/apply"
            className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground transition hover:opacity-90"
          >
            {t("apply")}
          </Link>
        </div>
      </div>
    </header>
  );
}