import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  NextIntlClientProvider,
  hasLocale,
} from "next-intl";
import { getTranslations } from "next-intl/server";

import { Header } from "@/components/Header";
import { Footer } from "@/components/footer";
import { SocialFloatingButtons } from "@/components/social-floating-buttons";
import {ReactNode} from "react";

const locales = ["ru", "en", "pl"];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    title: {
      default: t("title"),
      template: "%s | Akor Job Agency",
    },
    description: t("description"),
  };
}

export default async function LocaleLayout({children, params}: {children: ReactNode; params: Promise<{locale: string}>;
}) {
  const { locale } = await params;

  if (!hasLocale(locales, locale)) {
    notFound();
  }

  const messages = (
    await import(`../../../messages/${locale}.json`)
  ).default;

  return (
    <NextIntlClientProvider
      locale={locale}
      messages={messages}
    >
      <div className="flex min-h-screen flex-col">
        <Header />

        <main className="flex-1">
          {children}
        </main>

        <Footer />
        <SocialFloatingButtons />
      </div>
    </NextIntlClientProvider>
  );
}