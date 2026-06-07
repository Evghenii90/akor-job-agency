"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function CandidateForm() {
  const t = useTranslations("forms.candidate");

  const [submitted, setSubmitted] =
    useState(false);

  function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-xl bg-green-50 p-6">
        <h2 className="text-2xl font-bold">
          {t("successTitle")}
        </h2>

        <p className="mt-2">
          {t("successText")}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <Input placeholder={t("fullName")} />

      <Input placeholder={t("phone")} />

      <Input
        type="email"
        placeholder={t("email")}
      />

      <Input placeholder={t("citizenship")} />

      <Input placeholder={t("country")} />

      <Input placeholder={t("age")} />

      <Input placeholder={t("experience")} />

      <Input placeholder={t("license")} />

      <Input placeholder={t("english")} />

      <Textarea
        placeholder={t("additional")}
        rows={5}
      />

      <Button
        type="submit"
        className="w-full"
      >
        {t("submit")}
      </Button>
    </form>
  );
}