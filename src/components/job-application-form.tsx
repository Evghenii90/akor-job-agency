"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

export function JobApplicationForm() {
  const t = useTranslations("forms.jobApplication");

  const [submitted, setSubmitted] =
    useState(false);

  const handleSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-xl border bg-green-50 p-6">
        <h3 className="text-xl font-semibold">
          {t("successTitle")}
        </h3>

        <p className="mt-2">
          {t("successText")}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
    >
      <Input placeholder={t("fullName")} />

      <Input placeholder={t("phone")} />

      <Input
        type="email"
        placeholder={t("email")}
      />

      <Input placeholder={t("country")} />

      <Textarea
        placeholder={t("experience")}
        rows={4}
      />

      <Textarea
        placeholder={t("comment")}
        rows={4}
      />

      <div className="flex items-start gap-3">
        <Checkbox id="gdpr" />

        <label
          htmlFor="gdpr"
          className="text-sm"
        >
          {t("gdpr")}
        </label>
      </div>

      <div className="flex items-start gap-3">
        <Checkbox id="privacy" />

        <label
          htmlFor="privacy"
          className="text-sm"
        >
          {t("privacy")}
        </label>
      </div>

      <Button
        type="submit"
        className="w-full"
      >
        {t("submit")}
      </Button>
    </form>
  );
}