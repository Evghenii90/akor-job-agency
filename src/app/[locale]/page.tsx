import {Button} from "@/components/ui/button";
import {Link} from "@/i18n/navigation";
import {useTranslations} from "next-intl";
import {PopularJobs} from "@/components/home/popular-jobs";
import {Testimonials} from "@/components/home/testimonials";
import {CtaSection} from "@/components/home/cta-section";
import {CountriesSection} from "@/components/home/countries-section";
import {AdvantagesSection} from "@/components/home/advantages-section";
import {ProcessSection} from "@/components/home/process-section";
import Image from "next/image";

export default function HomePage() {
  const t = useTranslations("home");

  return (
    <main>
      <section className="bg-linear-to-b from-slate-50 to-white">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <section className="bg-linear-to-b from-slate-50 to-white">
              <div className="mx-auto max-w-7xl px-6 py-20 lg:py-24">
                <div className="max-w-3xl">
                  <span className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
                    {t("badge")}
                  </span>
                  <h1 className="mt-6 text-5xl font-bold leading-tight md:text-6xl">
                    {t("title")}
                  </h1>

                  <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
                    {t("subtitle")}
                  </p>

                  <div className="mt-8 flex flex-wrap gap-4">
                    <Link href="/apply">
                      <Button size="lg">
                        {t("applyCta")}
                      </Button>
                    </Link>

                    <Link href="/jobs">
                      <Button
                        variant="outline"
                        size="lg"
                      >
                        {t("viewJobsCta")}
                      </Button>
                      </Link>
                  </div>

                  <div className="mt-12 grid grid-cols-3 gap-6">
                    <div>
                      <div className="text-3xl font-bold">
                        500+
                      </div>

                      <div className="text-sm text-muted-foreground">
                        {t("stats.candidates")}
                      </div>
                    </div>

                    <div>
                      <div className="text-3xl font-bold">
                        100+
                      </div>

                      <div className="text-sm text-muted-foreground">
                        {t("stats.employers")}
                      </div>
                    </div>

                    <div>
                      <div className="text-3xl font-bold">
                        50+
                      </div>

                      <div className="text-sm text-muted-foreground">
                        {t("stats.vacancies")}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <div className="hidden lg:block">
              <Image
                src="/hero-worker.png"
                alt="Worker"
                width={650}
                height={650}
                className="rounded-3xl shadow-xl ml-auto"
              />
            </div>
          </div>
        </div>
      </section>

      <CountriesSection />

      <AdvantagesSection />
      <ProcessSection />

      <PopularJobs />
      <Testimonials />
      <CtaSection />

    </main>
  );
}