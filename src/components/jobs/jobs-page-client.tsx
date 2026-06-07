"use client";

import {useState} from "react";
import {jobs, type CategoryKey, type CountryKey} from "@/shared/data/jobs";
import {Link} from "@/i18n/navigation";
import {useTranslations} from "next-intl";
import Image from "next/image";
import {
  MapPin,
  Euro,
  House,
  Bus,
} from "lucide-react";
import { useSearchParams } from "next/navigation";

const CATEGORY_KEYS: CategoryKey[] = [
  "warehouse",
  "greenhouse",
  "packing",
  "production",
];

export default function JobsPageClient() {
  const t = useTranslations("jobsPage");
  const tc = useTranslations("common");
  const tj = useTranslations("jobsData");

  const [category, setCategory] =
    useState<CategoryKey | "all">("all");

  const searchParams = useSearchParams();

  const initialCountry =
    (searchParams.get("country") as CountryKey | null) || "all";

  const [country, setCountry] =
    useState<CountryKey | "all">(initialCountry);


  const filteredJobs = jobs.filter(
    (job) => {
      const matchesCountry =
        country === "all" ||
        job.country === country;

      const matchesCategory =
        category === "all" ||
        job.category === category;

      return (
        matchesCountry &&
        matchesCategory
      );
    }
  );

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <div className="mb-12">
        <h1 className="text-4xl font-bold">
          {t("title")}
        </h1>

        <p className="mt-3 text-muted-foreground">
          {t("subtitle")}
        </p>
        <p className="mt-3 text-muted-foreground">
          {t("found", {count: filteredJobs.length})}
        </p>
      </div>
      <div className="mb-10 flex flex-wrap gap-3">
        <button
          onClick={() => setCountry("all")}
          className={`
  h-20
  rounded-full
  border
  px-8
  text-lg
  font-medium
  transition
  ${
            country === "all"
              ? "bg-black text-white"
              : "bg-white hover:bg-slate-50"
          }
`}
        >
          {t("allJobs")}
        </button>

        <button
          onClick={() =>
            setCountry("netherlands")
          }
          className={`
  h-20
  rounded-full
  border
  px-8
  text-lg
  font-medium
  transition
  ${
            country === "netherlands"
              ? "bg-black text-white"
              : "bg-white hover:bg-slate-50"
          }
`}
        >
          🇳🇱 {tc("countries.netherlands")}
        </button>

        <button
          onClick={() =>
            setCountry("poland")
          }
          className={`
  h-20
  rounded-full
  border
  px-8
  text-lg
  font-medium
  transition
  ${
            country === "poland"
              ? "bg-black text-white"
              : "bg-white hover:bg-slate-50"
          }
`}
        >
          🇵🇱 {tc("countries.poland")}
        </button>

        <div className="flex flex-wrap gap-4">
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as CategoryKey | "all")
            }
            className="
    h-20
    rounded-full
    border
    bg-white
    px-8
    text-lg
    font-medium
    transition
    hover:bg-slate-50
  "
          >
            <option value="all">
              {t("allCategories")}
            </option>

            {CATEGORY_KEYS.map((key) => (
              <option key={key} value={key}>
                {tc(`categories.${key}`)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="min-h-[900px]">
        {filteredJobs.length === 0 ? (
          <div
            className="
      flex
      min-h-[650px]
      flex-col
      items-center
      justify-center
      rounded-3xl
      border
      text-center
    "
          >
            <div className="text-5xl">
              🔍
            </div>

            <h3 className="mt-4 text-2xl font-semibold">
              {t("notFoundTitle")}
            </h3>

            <p className="mt-2 text-muted-foreground">
              {t("notFoundText")}
            </p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {filteredJobs.map((job) => (
              <Link
                key={job.id}
                href={`/jobs/${job.id}`}
                className="
          block
          overflow-hidden
          rounded-2xl
          border
          bg-white
          shadow-sm
          transition-all
          hover:-translate-y-1
          hover:shadow-lg
        "
              >
                <div className="grid md:grid-cols-[280px_1fr]">
                  <div className="relative min-h-[260px]">
                    <Image
                      src={job.image}
                      alt={tj(`${job.contentKey}.title`)}
                      fill
                      className="
                object-cover
                transition
                duration-500
                hover:scale-105
              "
                    />
                  </div>

                  <div className="flex flex-col p-6">
                    <h2 className="text-2xl font-bold">
                      {tj(`${job.contentKey}.title`)}
                    </h2>

                    <p className="mt-2 line-clamp-2 text-muted-foreground">
                      {tj(`${job.contentKey}.description`)}
                    </p>

                    <div className="mt-6 space-y-3">
                      <div className="flex items-center gap-2">
                        <MapPin size={18} />

                        <span>
                  {tc(`cities.${job.city}`)}, {tc(`countries.${job.country}`)}
                </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <Euro size={18} />

                        <span className="font-medium">
                  {job.salaryAmount} {tc("perHour")}
                </span>
                      </div>

                      <div
                        className="
                  inline-flex
                  w-fit
                  rounded-full
                  bg-slate-100
                  px-3
                  py-1
                  text-xs
                  font-medium
                "
                      >
                        {tc(`categories.${job.category}`)}
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {job.housing && (
                          <div
                            className="
                      flex items-center gap-1
                      rounded-full
                      bg-green-100
                      px-3 py-1
                      text-xs
                      font-medium
                    "
                          >
                            <House size={14} />
                            {tc("housing")}
                          </div>
                        )}

                        {job.transport && (
                          <div
                            className="
                      flex items-center gap-1
                      rounded-full
                      bg-blue-100
                      px-3 py-1
                      text-xs
                      font-medium
                    "
                          >
                            <Bus size={14} />
                            {tc("transport")}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="mt-auto pt-8">
                      <div
                        className="
                  inline-flex
                  items-center
                  rounded-xl
                  bg-primary
                  px-6
                  py-3
                  font-medium
                  text-primary-foreground
                "
                      >
                        {t("details")}
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
