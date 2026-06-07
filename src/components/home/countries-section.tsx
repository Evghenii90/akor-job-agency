import Image from "next/image";
import {Link} from "@/i18n/navigation";
import {useTranslations} from "next-intl";

export function CountriesSection() {
  const t = useTranslations("countries");
  const tc = useTranslations("common");

  const countries = [
    {
      key: "netherlands" as const,
      flag: "🇳🇱",
      image: "/countries/netherlands.jpg",
    },
    {
      key: "poland" as const,
      flag: "🇵🇱",
      image: "/countries/poland.jpg",
    },
  ];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="mb-12 text-center text-3xl font-bold">
          {t("title")}
        </h2>

        <div className="grid gap-8 md:grid-cols-2">
          {countries.map((country) => (
            <Link
              key={country.key}
              href={`/jobs?country=${country.key}`}
              className="
    block
    overflow-hidden
    rounded-3xl
    border
    bg-white
    shadow-sm
    transition-all
    hover:-translate-y-1
    hover:shadow-xl
  "
            >
              <div className="relative h-60">
                <Image
                  src={country.image}
                  alt={tc(`countries.${country.key}`)}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-8">
                <div className="text-4xl">
                  {country.flag}
                </div>

                <h3 className="mt-4 text-2xl font-bold">
                  {tc(`countries.${country.key}`)}
                </h3>

                <div
                  className="
                    mt-3
                    inline-flex
                    rounded-full
                    bg-primary/10
                    px-3
                    py-1
                    text-sm
                    font-medium
                    text-primary
                  "
                >
                  {t(`${country.key}.vacancies`)}
                </div>

                <p className="mt-4 text-muted-foreground">
                  {t(`${country.key}.description`)}
                </p>
                <div className="mt-5 font-medium text-primary">
                  {t("viewJobs")}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
