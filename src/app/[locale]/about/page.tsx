import {useTranslations} from "next-intl";

export default function AboutPage() {
  const t = useTranslations("about");

  const whatWeDo = t.raw("whatWeDo.items") as string[];
  const whyUs = t.raw("whyUs.items") as string[];

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="mb-10 text-4xl font-bold">
        {t("title")}
      </h1>

      <div className="space-y-12">
        <section>
          <h2 className="mb-4 text-2xl font-semibold">
            {t("whoWeAre.title")}
          </h2>

          <p className="text-muted-foreground">
            {t("whoWeAre.text")}
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-semibold">
            {t("mission.title")}
          </h2>

          <p className="text-muted-foreground">
            {t("mission.text")}
          </p>
        </section>

        <section>
          <h2 className="mb-4 text-2xl font-semibold">
            {t("whatWeDo.title")}
          </h2>

          <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
            {whatWeDo.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="mb-6 text-2xl font-semibold">
            {t("whyUs.title")}
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            {whyUs.map((item) => (
              <div key={item} className="rounded-xl border p-6">
                ✓ {item}
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
