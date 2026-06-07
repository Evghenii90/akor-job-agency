import {Link} from "@/i18n/navigation";
import {useTranslations} from "next-intl";

import { Button } from "@/components/ui/button";

export function CtaSection() {
  const t = useTranslations("cta");

  return (
    <section className="py-16">
      <div className="mx-auto max-w-5xl px-6">
        <div
          className="
            rounded-3xl
            bg-linear-to-r from-primary to-primary/80
            shadow-xl
            px-10
            py-16
            text-center
            text-primary-foreground
          "
        >
          <h2 className="mb-12 text-center text-3xl font-bold">
            {t("title")}
          </h2>

          <p className="mt-4 opacity-90">
            {t("subtitle")}
          </p>

          <div className="mt-8">
            <Link href="/apply">
              <Button
                variant="secondary"
                size="lg"
              >
                {t("button")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}