// src/app/not-found.tsx

import Link from "next/link";
import { getTranslations } from "next-intl/server";

export default async function NotFound() {
  const t = await getTranslations("notFound");

  return (
    <main className="container flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <span className="text-7xl font-bold text-primary">404</span>

      <h1 className="mt-4 text-3xl font-bold">
        {t("title")}
      </h1>

      <p className="mt-3 max-w-md text-muted-foreground">
        {t("text")}
      </p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link
          href="/ru"
          className="rounded-lg bg-primary px-6 py-3 text-primary-foreground transition-opacity hover:opacity-90"
        >
          {t("home")}
        </Link>

        <Link
          href="/ru/jobs"
          className="rounded-lg border px-6 py-3 transition-colors hover:bg-accent"
        >
          {t("viewJobs")}
        </Link>
      </div>
    </main>
  );
}
