import { Suspense } from "react";
import { getTranslations } from "next-intl/server";
import JobsPageClient from "@/components/jobs/jobs-page-client";

export default async function JobsPage() {
  const t = await getTranslations("jobsPage");

  return (
    <Suspense fallback={<div>{t("loading")}</div>}>
      <JobsPageClient />
    </Suspense>
  );
}
