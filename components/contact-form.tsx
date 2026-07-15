"use client";

import { useState, type FormEvent, type ChangeEvent } from "react";

const NAME_MAX_LENGTH = 100;
const MESSAGE_MAX_LENGTH = 2000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactFormCopy = {
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submit: string;
  success: string;
  errors: {
    required: string;
    nameMax: string;
    phoneNumeric: string;
    emailInvalid: string;
    submitFailed: string;
  };
};

type ContactFormProps = {
  form: ContactFormCopy;
};

type FieldName = "name" | "phone" | "email" | "message";

type FormValues = Record<FieldName, string>;

const emptyValues: FormValues = {
  name: "",
  phone: "",
  email: "",
  message: "",
};

const inputClassName =
  "w-full border-b border-[#1a2241]/10 bg-transparent py-3 text-sm text-[#1a2241] outline-none placeholder:text-[#666]/70";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-sm text-red-600">{message}</p>;
}

export function ContactForm({ form }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">(
    "idle",
  );
  const [statusMessage, setStatusMessage] = useState("");

  const validate = (nextValues: FormValues) => {
    const nextErrors: Partial<Record<FieldName, string>> = {};

    if (!nextValues.name.trim()) {
      nextErrors.name = form.errors.required;
    } else if (nextValues.name.trim().length > NAME_MAX_LENGTH) {
      nextErrors.name = form.errors.nameMax;
    }

    if (!nextValues.phone.trim()) {
      nextErrors.phone = form.errors.required;
    } else if (!/^\d+$/.test(nextValues.phone.trim())) {
      nextErrors.phone = form.errors.phoneNumeric;
    }

    if (!nextValues.email.trim()) {
      nextErrors.email = form.errors.required;
    } else if (!EMAIL_PATTERN.test(nextValues.email.trim())) {
      nextErrors.email = form.errors.emailInvalid;
    }

    if (!nextValues.message.trim()) {
      nextErrors.message = form.errors.required;
    }

    return nextErrors;
  };

  const onNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    const name = event.target.value.slice(0, NAME_MAX_LENGTH);
    setValues((current) => ({ ...current, name }));
    setErrors((current) => ({ ...current, name: undefined }));
    setStatus("idle");
  };

  const onPhoneChange = (event: ChangeEvent<HTMLInputElement>) => {
    const phone = event.target.value.replace(/\D/g, "");
    setValues((current) => ({ ...current, phone }));
    setErrors((current) => ({ ...current, phone: undefined }));
    setStatus("idle");
  };

  const onEmailChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValues((current) => ({ ...current, email: event.target.value }));
    setErrors((current) => ({ ...current, email: undefined }));
    setStatus("idle");
  };

  const onMessageChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    const message = event.target.value.slice(0, MESSAGE_MAX_LENGTH);
    setValues((current) => ({ ...current, message }));
    setErrors((current) => ({ ...current, message: undefined }));
    setStatus("idle");
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setStatusMessage(form.errors.required);
      return;
    }

    setStatus("submitting");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: values.phone.trim(),
          email: values.email.trim(),
          message: values.message.trim(),
        }),
      });

      const data = (await response.json()) as { ok?: boolean; error?: string };

      if (!response.ok || !data.ok) {
        setStatus("error");
        setStatusMessage(data.error || form.errors.submitFailed);
        return;
      }

      setValues(emptyValues);
      setErrors({});
      setStatus("success");
      setStatusMessage(form.success);
    } catch {
      setStatus("error");
      setStatusMessage(form.errors.submitFailed);
    }
  };

  return (
    <form className="mt-10 flex flex-col gap-10" onSubmit={onSubmit} noValidate>
      <label className="flex flex-col gap-3">
        <span className="text-base font-medium uppercase tracking-[0.125em] text-[#1a2241]">
          {form.nameLabel}
        </span>
        <input
          type="text"
          name="name"
          value={values.name}
          onChange={onNameChange}
          placeholder={form.namePlaceholder}
          maxLength={NAME_MAX_LENGTH}
          autoComplete="name"
          required
          aria-invalid={Boolean(errors.name)}
          className={inputClassName}
        />
        <FieldError message={errors.name} />
      </label>

      <div className="grid gap-10 sm:grid-cols-2 sm:gap-8">
        <label className="flex flex-col gap-3">
          <span className="text-base font-medium uppercase tracking-[0.125em] text-[#1a2241]">
            {form.phoneLabel}
          </span>
          <input
            type="tel"
            name="phone"
            value={values.phone}
            onChange={onPhoneChange}
            placeholder={form.phonePlaceholder}
            inputMode="numeric"
            pattern="[0-9]*"
            autoComplete="tel"
            required
            aria-invalid={Boolean(errors.phone)}
            className={inputClassName}
          />
          <FieldError message={errors.phone} />
        </label>

        <label className="flex flex-col gap-3">
          <span className="text-base font-medium uppercase tracking-[0.125em] text-[#1a2241]">
            {form.emailLabel}
          </span>
          <input
            type="email"
            name="email"
            value={values.email}
            onChange={onEmailChange}
            placeholder={form.emailPlaceholder}
            autoComplete="email"
            required
            aria-invalid={Boolean(errors.email)}
            className={inputClassName}
          />
          <FieldError message={errors.email} />
        </label>
      </div>

      <label className="flex flex-col gap-3">
        <span className="text-base font-medium uppercase tracking-[0.125em] text-[#1a2241]">
          {form.messageLabel}
        </span>
        <textarea
          name="message"
          rows={3}
          value={values.message}
          onChange={onMessageChange}
          placeholder={form.messagePlaceholder}
          maxLength={MESSAGE_MAX_LENGTH}
          required
          aria-invalid={Boolean(errors.message)}
          className={`${inputClassName} min-h-[82px] resize-none`}
        />
        <FieldError message={errors.message} />
      </label>

      {statusMessage ? (
        <p
          role="status"
          className={`text-sm ${
            status === "success" ? "text-emerald-700" : "text-red-600"
          }`}
        >
          {statusMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex h-14 w-[230px] items-center justify-center gap-3 bg-[#1a2241] text-[15.75px] font-medium uppercase tracking-[0.025em] text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {form.submit}
        <span aria-hidden className="text-base leading-none">
          →
        </span>
      </button>
    </form>
  );
}
