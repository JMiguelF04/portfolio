"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";

import {
  CONTACT_LIMITS,
  normalizeContactInput,
  validateContactInput,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact-validation";
import type { LocalizedText } from "@/lib/site-types";

type Status = "idle" | "submitting" | "success" | "error";

const t = (content: Record<string, LocalizedText>, key: string, fallback: string) =>
  content[key]?.en || fallback;

const inputClass =
  "w-full rounded-xl bg-bg border px-4 py-3 text-sm text-text placeholder:text-text-muted outline-none transition-colors focus:border-accent";

export default function ContactForm({ content }: { content: Record<string, LocalizedText> }) {
  const startedAt = useRef(0);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [formError, setFormError] = useState("");

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const fieldErrors = validateContactInput(normalizeContactInput(data));

    setErrors(fieldErrors);
    setFormError("");
    if (Object.keys(fieldErrors).length > 0) {
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, startedAt: startedAt.current }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        error?: string;
        errors?: ContactErrors;
      };

      if (!response.ok) {
        setErrors(result.errors ?? {});
        setFormError(result.error ?? "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setFormError("Could not send your message. Check your connection and try again.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="max-w-2xl mx-auto mb-12 p-8 rounded-2xl bg-bg-card border border-accent/40 text-center"
      >
        <p className="font-display italic text-2xl mb-2">
          {t(content, "contact.form.successTitle", "Message sent")}
        </p>
        <p className="text-text-secondary text-sm mb-6">
          {t(content, "contact.form.successBody", "Thanks for reaching out. I'll get back to you soon.")}
        </p>
        <button
          type="button"
          onClick={() => {
            startedAt.current = Date.now();
            setStatus("idle");
          }}
          className="text-sm text-accent hover:text-accent-hover transition-colors"
        >
          {t(content, "contact.form.sendAnother", "Send another message")}
        </button>
      </div>
    );
  }

  const field = (
    name: ContactField,
    label: string,
    props: { type?: string; required?: boolean; maxLength: number; autoComplete?: string },
  ) => (
    <div>
      <label htmlFor={`contact-${name}`} className="block text-xs text-text-muted uppercase tracking-widest font-medium mb-2">
        {label}
        {props.required ? "" : ` (${t(content, "contact.form.optional", "optional")})`}
      </label>
      <input
        id={`contact-${name}`}
        name={name}
        type={props.type ?? "text"}
        required={props.required}
        maxLength={props.maxLength}
        autoComplete={props.autoComplete}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
        className={`${inputClass} ${errors[name] ? "border-red-500" : "border-border"}`}
      />
      {errors[name] && (
        <p id={`contact-${name}-error`} className="mt-1.5 text-xs text-red-400">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="max-w-2xl mx-auto mb-12 p-6 md:p-8 rounded-2xl bg-bg-card border border-border space-y-5"
    >
      <div className="grid sm:grid-cols-2 gap-5">
        {field("name", t(content, "contact.form.name", "Name"), {
          required: true,
          maxLength: CONTACT_LIMITS.name.max,
          autoComplete: "name",
        })}
        {field("email", t(content, "contact.form.email", "Email"), {
          type: "email",
          required: true,
          maxLength: CONTACT_LIMITS.email.max,
          autoComplete: "email",
        })}
      </div>
      {field("company", t(content, "contact.form.company", "Company"), {
        maxLength: CONTACT_LIMITS.company.max,
        autoComplete: "organization",
      })}

      {/* Honeypot: hidden from people and screen readers, tempting for bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] w-px h-px overflow-hidden">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-xs text-text-muted uppercase tracking-widest font-medium mb-2">
          {t(content, "contact.form.message", "Message")}
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={6}
          maxLength={CONTACT_LIMITS.message.max}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className={`${inputClass} resize-y ${errors.message ? "border-red-500" : "border-border"}`}
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-red-400">
            {errors.message}
          </p>
        )}
      </div>

      {formError && (
        <p role="alert" className="text-sm text-red-400">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full sm:w-auto px-8 py-3 rounded-full bg-accent text-bg font-medium text-sm hover:bg-accent-hover transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "submitting"
          ? t(content, "contact.form.sending", "Sending...")
          : t(content, "contact.form.submit", "Send message")}
      </button>
    </form>
  );
}
