"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { contactData } from "@/lib/data";

import {
  MAX_COMPANY,
  MAX_EMAIL,
  MAX_MSG,
  MAX_NAME,
  MAX_PHONE,
  validateContactField,
  validateContactForm,
} from "@/lib/contactValidation";

const initial = {
  name: "",
  email: "",
  phone: "",
  company: "",
  budget: "",
  timeline: "",
  message: "",
  website: "", // honeypot: must stay empty
};

function Field({ label, error, required, children }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1.5">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-rose-600">{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const params = useSearchParams();
  const preset = params.get("service");

  const [values, setValues] = useState(initial);
  const [selected, setSelected] = useState(() =>
    preset && contactData.services.includes(preset) ? [preset] : []
  );
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [serverError, setServerError] = useState("");

  const inputCls = (hasError) =>
    `w-full px-4 py-3 rounded-lg border bg-white text-base sm:text-sm transition focus:outline-none focus:ring-2 ${
      hasError
        ? "border-rose-400 focus:ring-rose-300"
        : "border-slate-300 focus:ring-[var(--brand)] focus:border-transparent"
    }`;

  function onChange(e) {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) {
      const err = validateContactField(name, value);
      setErrors((er) => ({ ...er, [name]: err }));
    }
  }

  function onBlur(e) {
    const { name, value } = e.target;
    const err = validateContactField(name, value);
    setErrors((er) => ({ ...er, [name]: err }));
  }

  function toggleService(s) {
    setSelected((cur) => {
      const next = cur.includes(s) ? cur.filter((x) => x !== s) : [...cur, s];
      if (errors.services) {
        const err = validateContactField("services", next);
        setErrors((er) => ({ ...er, services: err }));
      }
      return next;
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");

    const er = validateContactForm(values, selected);
    setErrors(er);
    if (Object.keys(er).length) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, services: selected }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (data.errors && typeof data.errors === "object") {
          setErrors(data.errors);
        }
        setServerError(data.error || "Something went wrong. Please try again.");
        setStatus("error");
        return;
      }
      setStatus("success");
    } catch {
      setServerError("Network error. Please check your connection and try again.");
      setStatus("error");
    }
  }

  function reset() {
    setValues(initial);
    setSelected([]);
    setErrors({});
    setStatus("idle");
  }

  /* ---------- Success screen ---------- */
  if (status === "success") {
    return (
      <div className="animate-fade-up p-10 rounded-2xl border border-emerald-200 bg-emerald-50 text-center">
        <div className="mx-auto h-16 w-16 rounded-full bg-emerald-500 text-white text-3xl flex items-center justify-center">
          ✓
        </div>
        <h3 className="mt-5 text-2xl font-bold text-slate-900">Message sent!</h3>
        <p className="mt-2 text-slate-600">
          Thank you for reaching out. We will reply within 24 hours at the email
          you provided.
        </p>
        <button
          onClick={reset}
          className="mt-6 px-5 py-2.5 rounded-lg border border-emerald-600 text-emerald-700 text-sm font-semibold hover:bg-emerald-600 hover:text-white transition"
        >
          Send another message
        </button>
      </div>
    );
  }

  /* ---------- Form ---------- */
  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="p-5 sm:p-6 md:p-8 rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-200/60 space-y-5 sm:space-y-6"
    >
      <div>
        <h2 className="text-2xl font-bold">Tell us about your project</h2>
        <p className="mt-1 text-sm text-slate-500">
          Fields marked <span className="text-rose-500">*</span> are required.
        </p>
      </div>

      {/* Honeypot: hidden from humans, bots fill it */}
      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            type="text"
            name="website"
            value={values.website}
            onChange={onChange}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" required error={errors.name}>
          <input
            name="name"
            value={values.name}
            onChange={onChange}
            onBlur={onBlur}
            maxLength={MAX_NAME}
            placeholder="Your name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            className={inputCls(errors.name)}
          />
        </Field>
        <Field label="Email" required error={errors.email}>
          <input
            name="email"
            type="email"
            value={values.email}
            onChange={onChange}
            onBlur={onBlur}
            maxLength={MAX_EMAIL}
            placeholder="you@company.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            className={inputCls(errors.email)}
          />
        </Field>
        <Field label="Phone" required error={errors.phone}>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            value={values.phone}
            onChange={onChange}
            onBlur={onBlur}
            maxLength={MAX_PHONE}
            placeholder="+91 98765 43210"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            className={inputCls(errors.phone)}
          />
        </Field>
        <Field label="Company" error={errors.company}>
          <input
            name="company"
            value={values.company}
            onChange={onChange}
            onBlur={onBlur}
            maxLength={MAX_COMPANY}
            placeholder="Company or organisation"
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            className={inputCls(errors.company)}
          />
        </Field>
      </div>

      {/* Service chips */}
      <div>
        <p className="block text-sm font-medium text-slate-700 mb-2">
          What do you need? <span className="text-slate-400 font-normal">(select all that apply)</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {contactData.services.map((s) => {
            const on = selected.includes(s);
            return (
              <button
                type="button"
                key={s}
                onClick={() => toggleService(s)}
                aria-pressed={on}
                className={`px-3 py-1.5 sm:px-3.5 rounded-full text-xs sm:text-sm border transition ${
                  on
                    ? "bg-[var(--brand)] border-[var(--brand)] text-white shadow-sm"
                    : "bg-white border-slate-300 text-slate-600 hover:border-[var(--brand)] hover:text-[var(--brand)]"
                }`}
              >
                {on && "✓ "}
                {s}
              </button>
            );
          })}
        </div>
        {errors.services && <p className="mt-1.5 text-xs text-rose-600">{errors.services}</p>}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Budget" error={errors.budget}>
          <select
            name="budget"
            value={values.budget}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={Boolean(errors.budget)}
            className={inputCls(errors.budget)}
          >
            <option value="">Select a range</option>
            {contactData.budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </Field>
        <Field label="Timeline" error={errors.timeline}>
          <select
            name="timeline"
            value={values.timeline}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={Boolean(errors.timeline)}
            className={inputCls(errors.timeline)}
          >
            <option value="">When do you need it?</option>
            {contactData.timelines.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Project details" required error={errors.message}>
        <textarea
          name="message"
          value={values.message}
          onChange={(e) =>
            e.target.value.length <= MAX_MSG && onChange(e)
          }
          onBlur={onBlur}
          maxLength={MAX_MSG}
          rows={6}
          placeholder="Describe your idea, the problem you want to solve, or the machines and systems involved..."
          aria-invalid={Boolean(errors.message)}
          className={inputCls(errors.message)}
        />
        <p className="mt-1 text-right text-xs text-slate-400">
          {values.message.length}/{MAX_MSG}
        </p>
      </Field>

      {status === "error" && (
        <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-sm text-rose-700">
          {serverError}
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-lg bg-[var(--brand)] text-white font-semibold transition hover:bg-[var(--brand-dark)] disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {status === "sending" ? (
          <>
            <span className="h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
            Sending...
          </>
        ) : (
          "Send Message →"
        )}
      </button>

      <p className="text-xs text-slate-400">
        By sending this form you agree that we may contact you about your
        enquiry. We never share your details.
      </p>
    </form>
  );
}