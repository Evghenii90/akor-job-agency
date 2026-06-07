import {
  FileText,
  Phone,
  Search,
  Plane,
} from "lucide-react";
import {useTranslations} from "next-intl";

export function ProcessSection() {
  const t = useTranslations("process");

  const steps = [
    {icon: FileText, number: "01", key: "apply"},
    {icon: Phone, number: "02", key: "consultation"},
    {icon: Search, number: "03", key: "selection"},
    {icon: Plane, number: "04", key: "departure"},
  ];

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-14 text-center">
          <h2 className="text-3xl font-bold">
            {t("title")}
          </h2>

          <p className="mt-3 text-muted-foreground">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.number}
                className="
                  relative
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
                <div
                  className="
                    absolute
                    right-6
                    top-6
                    text-4xl
                    font-bold
                    text-slate-100
                  "
                >
                  {step.number}
                </div>

                <Icon
                  size={42}
                  className="mb-5 text-primary"
                />

                <h3 className="text-lg font-semibold">
                  {t(`${step.key}.title`)}
                </h3>

                <p className="mt-3 text-sm text-muted-foreground">
                  {t(`${step.key}.description`)}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}