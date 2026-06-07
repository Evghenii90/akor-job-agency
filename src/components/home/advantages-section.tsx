import {
  ShieldCheck,
  FileText,
  House,
  BriefcaseBusiness,
} from "lucide-react";
import {useTranslations} from "next-intl";

export function AdvantagesSection() {
  const t = useTranslations("advantages");

  const advantages = [
    {icon: ShieldCheck, key: "legal"},
    {icon: FileText, key: "documents"},
    {icon: House, key: "housing"},
    {icon: BriefcaseBusiness, key: "choice"},
  ];

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center text-3xl font-bold">
          <h2 className="text-3xl font-bold">
            {t("title")}
          </h2>

          <p className="mt-3 text-muted-foreground">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {advantages.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.key}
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
                <Icon
                  className="mb-4 text-primary"
                  size={40}
                />

                <h3 className="text-lg font-semibold">
                  {t(`${item.key}.title`)}
                </h3>

                <p className="mt-3 text-sm text-muted-foreground">
                  {t(`${item.key}.description`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}