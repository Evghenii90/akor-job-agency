import {Link} from "@/i18n/navigation";
import { useTranslations } from "next-intl";

import {
  FaInstagram,
  FaTelegramPlane,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";

export function Footer() {
  const t = useTranslations("footer");
  return (
    <footer id="footer" className="mt-20 border-t bg-slate-50">
      <div className="mx-auto max-w-7xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Компания */}
          <div>
            <h3 className="text-xl font-bold">
              Akor Job Agency
            </h3>

            <p className="mt-4 text-sm text-muted-foreground">
              {t("companyDescription")}
            </p>
          </div>

          {/* Навигация */}
          <div>
            <h3 className="mb-4 font-semibold">
              {t("navigation")}
            </h3>

            <div className="flex flex-col gap-2 text-sm">
              <Link href="/">{t("home")}</Link>
              <Link href="/jobs">{t("jobs")}</Link>
              <Link href="/apply">{t("apply")}</Link>
              <Link href="/about">{t("about")}</Link>
              <Link href="/contact">{t("contact")}</Link>
            </div>
          </div>

          {/* Документы */}
          <div>
            <h3 className="mb-4 font-semibold">
              {t("documents")}
            </h3>

            <div className="flex flex-col gap-2 text-sm">
              <Link href="#">
                {t("privacy")}
              </Link>

              <Link href="#">
                GDPR / RODO
              </Link>

              <Link href="#">
                Cookies
              </Link>

              <Link href="#">
                {t("agreement")}
              </Link>
            </div>
          </div>

          {/* Контакты */}
          <div>
            <h3 className="mb-4 font-semibold">
              {t("contact")}
            </h3>

            <div className="space-y-2 text-sm">
              <p>info@akordirect.com</p>
              <p>+31 XX XXX XX XX</p>
            </div>

            <div className="mt-5 flex gap-3">
              <a
                href="https://www.instagram.com/akordirect.jobagency"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-pink-500 text-white transition hover:scale-110"
              >
                <FaInstagram size={18} />
              </a>

              <a
                href="https://www.youtube.com/@AkorDirectJobAgency"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-red-500 text-white transition hover:scale-110"
              >
                <FaYoutube size={18} />
              </a>

              <a
                href="https://www.tiktok.com/@akordirect_job_agency"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-black text-white transition hover:scale-110"
              >
                <FaTiktok size={18} />
              </a>

              <a
                href="https://t.me/WorkNetherlands_bot"
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-500 text-white transition hover:scale-110"
              >
                <FaTelegramPlane size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t pt-6 text-center text-sm text-muted-foreground">
          © 2026 Akor Job Agency. {t("rights")}
        </div>
      </div>
    </footer>
  );
}