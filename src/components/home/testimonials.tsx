import {useTranslations} from "next-intl";

export function Testimonials() {
  const t = useTranslations("testimonials");

  const testimonials = ["first", "second", "third"].map((key) => ({
    name: t(`${key}.name`),
    country: t(`${key}.country`),
    text: t(`${key}.text`),
  }));

  return (
    <section className="bg-slate-50 py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold">
            {t("title")}
          </h2>

          <p className="mt-3 text-muted-foreground">
            {t("subtitle")}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((review) => (
            <div
              key={review.name}
              className="
                flex
                h-full
                flex-col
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
              <div className="mb-4 text-yellow-500">
                ★★★★★
              </div>

              <p className="text-muted-foreground">
                &#34;{review.text}&#34;
              </p>

              <div className="mt-auto flex items-center gap-4 pt-8">
                <div
                  className="
                    flex
                    h-12
                    w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    bg-primary/10
                    font-semibold
                    text-primary
                  "
                >
                  {review.name[0]}
                </div>

                <div>
                  <h4 className="font-semibold">
                    {review.name}
                  </h4>

                  <p className="text-sm text-muted-foreground">
                    {review.country}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}