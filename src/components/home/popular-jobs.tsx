import {Link} from "@/i18n/navigation";
import {useTranslations} from "next-intl";

import { jobs } from "@/shared/data/jobs";

export function PopularJobs() {
  const t = useTranslations("popularJobs");
  const tc = useTranslations("common");
  const tj = useTranslations("jobsData");

  const popularJobs = jobs.slice(0, 3);

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold">
              {t("title")}
            </h2>

            <p className="mt-2 text-muted-foreground">
              {t("subtitle")}
            </p>
          </div>

          <Link
            href="/jobs"
            className="font-medium text-primary"
          >
            {t("viewAll")}
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {popularJobs.map((job) => (
            <div
              key={job.id}
              className="
rounded-3xl
border
bg-white
p-6
shadow-sm
transition-all
hover:-translate-y-1
hover:shadow-lg
"
            >
              <h3 className="text-xl font-semibold">
                {tj(`${job.contentKey}.title`)}
              </h3>

              <p className="mt-3 text-muted-foreground">
                📍 {tc(`cities.${job.city}`)}, {tc(`countries.${job.country}`)}
              </p>

              <p className="mt-2 font-medium">
                💰 {job.salaryAmount} {tc("perHour")}
              </p>

              <div className="mt-4 flex gap-2">
                {job.housing && (
                  <span className="rounded-full bg-green-100 px-3 py-1 text-xs">
                    🏠 {tc("housing")}
                  </span>
                )}

                {job.transport && (
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs">
                    🚌 {tc("transport")}
                  </span>
                )}
              </div>

              <Link
                href={`/jobs/${job.id}`}
                className="
                  mt-6
                  inline-flex
                  rounded-lg
                  bg-primary
                  px-4
                  py-2
                  text-primary-foreground
                "
              >
                {t("details")}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
