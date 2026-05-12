"use client";

import { FormEvent, useState } from "react";

const initialState = {
  name: "",
  phone: "",
  email: "",
  projectType: "",
  budget: "",
  message: ""
};

export function LeadForm() {
  const [formData, setFormData] = useState(initialState);
  const [status, setStatus] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setStatus("Submitting...");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string };

      if (res.ok) {
        setStatus("Thanks! We will contact you shortly.");
        setFormData(initialState);
        return;
      }

      if (data.error === "Email pipeline not configured") {
        setStatus("Form email is temporarily unavailable. Please use WhatsApp for quick response.");
        return;
      }

      setStatus("Unable to submit right now. Please try WhatsApp.");
    } catch {
      setStatus("Network issue detected. Please try again or use WhatsApp.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-3 rounded-xl border border-stone-200 bg-white p-6">
      <input className="rounded border p-2" placeholder="Name" required value={formData.name} onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))} />
      <input className="rounded border p-2" placeholder="Phone" required value={formData.phone} onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))} />
      <input className="rounded border p-2" type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))} />
      <input className="rounded border p-2" placeholder="Project Type" value={formData.projectType} onChange={(e) => setFormData((p) => ({ ...p, projectType: e.target.value }))} />
      <input className="rounded border p-2" placeholder="Budget Range" value={formData.budget} onChange={(e) => setFormData((p) => ({ ...p, budget: e.target.value }))} />
      <textarea className="rounded border p-2" placeholder="Project details" rows={4} value={formData.message} onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))} />
      <button className="rounded-md bg-brand-primary px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-60" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Book Consultation"}
      </button>
      <p className="text-sm text-stone-600">{status}</p>
    </form>
  );
}
