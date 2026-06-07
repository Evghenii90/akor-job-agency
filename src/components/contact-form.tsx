"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export function ContactForm() {
  const t = useTranslations("forms.contact");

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
      className="space-y-4 rounded-xl border p-6"
    >
      <Input placeholder={t("name")} />

      <Input
        type="email"
        placeholder={t("email")}
      />

      <Textarea
        rows={5}
        placeholder={t("message")}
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