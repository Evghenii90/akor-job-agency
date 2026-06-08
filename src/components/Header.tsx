"use client";

import { useState } from "react";

import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";

import { Menu } from "lucide-react";
import ReactCountryFlag from "react-country-flag";

const menuItems = [
  { key: "home", href: "/" },
  { key: "jobs", href: "/jobs" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
];

const locales = ["ru", "en", "pl"] as const;
type Locale = (typeof locales)[number];

const languageConfig = {
  ru: {
    flag: "RU",
    label: "Русский",
  },
  en: {
    flag: "GB",
    label: "English",
  },
  pl: {
    flag: "PL",
    label: "Polski",
  },
};

export function Header() {
  const [open, setOpen] = useState(false);

  const t = useTranslations("header");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const currentLocale =
    (locale as Locale) || "ru";

  const currentLanguage =
    languageConfig[currentLocale];

  const changeLocale = (
    value: Locale | null
  ) => {
    if (!value) return;

    router.replace(pathname, {
      locale: value,
    });

    setOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-bold text-white">
            A
          </div>

          <div>
            <div className="font-bold">
              Akor
            </div>

            <div className="text-xs text-muted-foreground">
              Job Agency
            </div>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {menuItems.map((item) => {
            const isActive =
              pathname === item.href;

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

        <div className="flex items-center gap-3">
          {/* Desktop Language */}
          <div className="hidden md:block">
            <Select
              value={currentLocale}
              onValueChange={changeLocale}
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue>
                  <span className="flex items-center gap-2">
                    <ReactCountryFlag
                      countryCode={
                        currentLanguage.flag
                      }
                      svg
                      style={{
                        width: "20px",
                        height: "15px",
                      }}
                    />

                    {currentLanguage.label}
                  </span>
                </SelectValue>
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="ru">
                  🇷🇺 Русский
                </SelectItem>

                <SelectItem value="en">
                  🇬🇧 English
                </SelectItem>

                <SelectItem value="pl">
                  🇵🇱 Polski
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Desktop Apply */}
          <Link
            href="/apply"
            className="
              hidden
              rounded-lg
              bg-primary
              px-4
              py-2
              text-sm
              text-primary-foreground
              transition
              hover:opacity-90
              md:block
            "
          >
            {t("apply")}
          </Link>

          {/* Mobile Menu */}
          <Sheet
            open={open}
            onOpenChange={setOpen}
          >
            <SheetTrigger
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-lg
                border
                md:hidden
              "
            >
              <Menu size={20} />
            </SheetTrigger>

            <SheetContent side="right" className="p-0 overflow-y-auto">
              <div className="flex h-full flex-col">
                <nav className="flex flex-col gap-5 px-6 pt-16 text-lg">
                  {menuItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="
  text-xl
  font-medium
  transition-colors
  hover:text-primary
"
                    >
                      {t(item.key)}
                    </Link>
                  ))}
                </nav>

                <div className="mt-10 border-t px-6 py-6">
                  <div className="mb-3 text-sm text-muted-foreground">
                    Language
                  </div>

                  <Select
                    value={currentLocale}
                    onValueChange={changeLocale}
                  >
                    <SelectTrigger>
                      <SelectValue>
            <span className="flex items-center gap-2">
              <ReactCountryFlag
                countryCode={currentLanguage.flag}
                svg
                style={{
                  width: "20px",
                  height: "15px",
                }}
              />

              {currentLanguage.label}
            </span>
                      </SelectValue>
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="ru">
                        🇷🇺 Русский
                      </SelectItem>

                      <SelectItem value="en">
                        🇬🇧 English
                      </SelectItem>

                      <SelectItem value="pl">
                        🇵🇱 Polski
                      </SelectItem>
                    </SelectContent>
                  </Select>

                  <Link
                    href="/apply"
                    onClick={() => setOpen(false)}
                    className="
          mt-4
          flex
          justify-center
          rounded-lg
          bg-primary
          px-4
          py-3
          font-medium
          text-primary-foreground
        "
                  >
                    {t("apply")}
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}