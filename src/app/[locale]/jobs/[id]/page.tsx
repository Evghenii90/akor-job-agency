import {jobs} from "@/shared/data/jobs";
import {notFound} from "next/navigation";
import { JobApplicationForm } from "@/components/job-application-form";
import Image from "next/image";
import {Link} from "@/i18n/navigation";
import {getTranslations} from "next-intl/server";

interface Props {
  params: Promise<{
    id: string;
  }>;
}

export default async function JobDetailsPage({params}: Props) {
  const {id} = await params;

  const job = jobs.find(
    (item) => item.id === id
  );

  if (!job) {
    notFound();
  }

  const t = await getTranslations("jobDetails");
  const tc = await getTranslations("common");
  const tj = await getTranslations("jobsData");

  const title = tj(`${job.contentKey}.title`);
  const requirements = tj.raw(`${job.contentKey}.requirements`) as string[];
  const benefits = tj.raw(`${job.contentKey}.benefits`) as string[];

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
        <div>
      <h1 className="mb-6 text-4xl font-bold">
        {title}
      </h1>
          <div className="mb-8 flex flex-wrap gap-3">

  <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium">
    💰 {job.salaryAmount} {tc("perHour")}
  </span>

            <span className="rounded-full bg-blue-100 px-4 py-2 text-sm font-medium">
    📍 {tc(`countries.${job.country}`)}
  </span>

            {job.housing && (
              <span className="rounded-full bg-amber-100 px-4 py-2 text-sm font-medium">
      🏠 {tc("housing")}
    </span>
            )}

            {job.transport && (
              <span className="rounded-full bg-purple-100 px-4 py-2 text-sm font-medium">
      🚌 {tc("transport")}
    </span>
            )}
          </div>
          <div className="relative mt-8 h-[350px] overflow-hidden rounded-3xl">
            <Image
              src={job.image}
              alt={title}
              fill
              priority
              className="object-cover"
            />

            <div className="absolute inset-0 bg-black/20" />
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">

            <div className="rounded-2xl border p-4">
              <div className="text-sm text-muted-foreground">
                {t("location")}
              </div>

              <div className="mt-2 font-semibold">
                {tc(`cities.${job.city}`)}
              </div>

              <div className="text-sm text-muted-foreground">
                {tc(`countries.${job.country}`)}
              </div>
            </div>

            {"employer" in job && (
              <div className="rounded-2xl border p-4">
                <div className="text-sm text-muted-foreground">
                  {t("employer")}
                </div>

                <div className="mt-2 font-semibold">
                  {job.employer}
                </div>
              </div>
            )}

            <div className="rounded-2xl border p-4">
              <div className="text-sm text-muted-foreground">
                {t("salary")}
              </div>

              <div className="mt-2 font-semibold">
                {job.salaryAmount} {tc("perHour")}
              </div>
            </div>

            {"hoursPerWeek" in job && (
              <div className="rounded-2xl border p-4">
                <div className="text-sm text-muted-foreground">
                  {t("schedule")}
                </div>

                <div className="mt-2 font-semibold">
                  {job.hoursPerWeek} {tc("hoursPerWeek")}
                </div>
              </div>
            )}

          </div>

          <section className="mt-10 rounded-2xl border bg-white p-6">
        <h2 className="mb-4 text-2xl font-semibold">
          {t("description")}
        </h2>

        <p>{tj(`${job.contentKey}.description`)}</p>
      </section>

      {requirements && (
        <section className="mt-10">
          <h2 className="mb-4 text-2xl font-semibold">
            {t("requirements")}
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            {requirements.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

      {benefits && (
        <section className="mt-10 rounded-2xl border bg-white p-6">
          <h2 className="mb-4 text-2xl font-semibold">
            {t("benefits")}
          </h2>

          <ul className="list-disc space-y-2 pl-6">
            {benefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}

          <section
            id="apply"
            className="mt-16"
          >
        <h2 className="mb-6 text-3xl font-bold">
          {t("applyTitle")}
        </h2>

            <div
              className="rounded-3xl border bg-white p-8 shadow-sm"
            >
          <JobApplicationForm />
        </div>
      </section>
        </div>

        <aside>
          <div
            className="
          sticky top-24
          rounded-2xl
          border
          bg-white
          p-6
          shadow-sm
        "
          >
            <h3 className="text-xl font-bold">
              {t("sidebarTitle")}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              {t("sidebarText")}
            </p>

            <div className="mt-6 space-y-3">
              <p>
                📍 {tc(`cities.${job.city}`)}, {tc(`countries.${job.country}`)}
              </p>

              <p>
                💰 {job.salaryAmount} {tc("perHour")}
              </p>

              {job.hoursPerWeek && (
                <p>
                  🕒 {job.hoursPerWeek} {tc("hoursPerWeek")}
                </p>
              )}

              {job.housing && (
                <p>
                  🏠 {t("housingProvided")}
                </p>
              )}

              {job.transport && (
                <p>
                  🚌 {t("transportProvided")}
                </p>
              )}
            </div>

            <Link
              href="#apply"
              className="mt-8 flex w-full justify-center rounded-xl bg-primary px-4 py-4 font-semibold text-primary-foreground transition hover:opacity-90 "
            >
              {t("applyButton")}
            </Link >
          </div>
        </aside>
      </div>
    </main>
  );
}
