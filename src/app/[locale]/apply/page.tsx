import { CandidateForm } from "@/components/candidate-form";
import {useTranslations} from "next-intl";

export default function ApplyPage() {
  const t = useTranslations("apply");

  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="mb-4 text-4xl font-bold">
        {t("title")}
      </h1>

      <p className="mb-10 text-muted-foreground">
        {t("subtitle")}
      </p>

      <div className="rounded-xl border p-6">
        <CandidateForm />
      </div>
    </main>
  );
}
