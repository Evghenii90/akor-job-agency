import { ContactForm } from "@/components/contact-form";
import {useTranslations} from "next-intl";

export default function ContactPage() {
  const t = useTranslations("contact");

  return (
    <main className="mx-auto max-w-7xl px-6 py-16">
      <h1 className="mb-10 text-4xl font-bold">
        {t("title")}
      </h1>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="mb-6 text-2xl font-semibold">
            {t("subtitle")}
          </h2>

          <div className="space-y-4">
            <div>
              <p className="font-medium">{t("phone")}</p>
              <p className="text-muted-foreground">
                +31 XX XXX XX XX
              </p>
            </div>

            <div>
              <p className="font-medium">{t("email")}</p>
              <p className="text-muted-foreground">
                info@akordirect.com
              </p>
            </div>

            <div>
              <p className="font-medium">{t("whatsapp")}</p>
              <p className="text-muted-foreground">
                +31 XX XXX XX XX
              </p>
            </div>

            <div>
              <p className="font-medium">{t("telegram")}</p>
              <p className="text-muted-foreground">
                @AkorDirect
              </p>
            </div>
          </div>
        </div>

        <div>
          <ContactForm />
        </div>
      </div>
    </main>
  );
}