"use client";

import { useActionState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { submitContactForm, type ContactFormState } from "@/features/contact/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const initialState: ContactFormState = {
  success: false,
  message: "",
};

export function ContactForm() {
  const { t } = useI18n();
  const form = t.contact.form;
  const [state, formAction, pending] = useActionState(submitContactForm, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Input name="name" placeholder={form.name} required />
        <Input name="email" type="email" placeholder={form.email} required />
      </div>
      <Input name="phone" placeholder={form.phone} />
      <Input name="subject" placeholder={form.subject} required />
      <Textarea name="message" placeholder={form.message} required />
      <Button type="submit" disabled={pending}>
        {pending ? form.submitting : form.submit}
      </Button>
      {state.message ? (
        <p className={`text-sm ${state.success ? "text-green-600" : "text-red-600"}`}>
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
