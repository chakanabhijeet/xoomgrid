"use client";
import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | success | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");

    const formData = Object.fromEntries(new FormData(e.target));

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error();
      setStatus("success");
      e.target.reset();
    } catch {
      setStatus("error");
    }
  }

  const input =
    "w-full px-4 py-3 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[var(--brand)]";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input name="name" required placeholder="Your name" className={input} />
      <input name="email" type="email" required placeholder="Your email" className={input} />
      <input name="phone" placeholder="Phone (optional)" className={input} />
      <select name="budget" className={input} defaultValue="">
        <option value="" disabled>Project budget</option>
        <option>Under ₹25K</option>
        <option>₹25K – ₹50K</option>
        <option>₹50K – ₹1L</option>
        <option>₹1L+</option>
      </select>
      <textarea
        name="message"
        required
        rows={5}
        placeholder="Tell us about your project"
        className={input}
      />
      <button
        type="submit"
        disabled={status === "sending"}
        className="px-6 py-3 rounded-lg bg-[var(--brand)] text-white font-semibold hover:bg-[var(--brand-dark)] disabled:opacity-60"
      >
        {status === "sending" ? "Sending..." : "Send Message"}
      </button>

      {status === "success" && (
        <p className="text-green-600 text-sm">Thanks! We will contact you soon.</p>
      )}
      {status === "error" && (
        <p className="text-red-600 text-sm">Something went wrong. Please try again.</p>
      )}
    </form>
  );
}