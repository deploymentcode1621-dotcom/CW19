"use client";
import type { FormEvent } from "react";
import type { Content } from "@/lib/content";
import { site } from "@/lib/site";

export default function AppointmentForm({ form, doctors }: { form: Content["contact"]["form"]; doctors: Content["doctors"]["items"] }) {
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const id = String(data.get("doctor"));
    const phone = site.phones.find((p) => p.id === id) ?? site.phones[0];
    const lines = [
      form.message,
      `${form.name}: ${data.get("name")}`,
      `${form.doctor}: ${doctors.find((d) => d.id === id)?.name}`,
      `${form.date}: ${data.get("date")}`,
      data.get("reason") ? `${form.reason}: ${data.get("reason")}` : "",
    ].filter(Boolean);
    window.open(`https://wa.me/${phone.tel.slice(1)}?text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  }
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
  return (
    <form onSubmit={submit} className="card grid gap-4">
      <h2 className="h2">{form.title}</h2>
      <label className="field">{form.name}<input name="name" required autoComplete="name" maxLength={80} /></label>
      <label className="field">{form.doctor}
        <select name="doctor">{doctors.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select>
      </label>
      <label className="field">{form.date}<input type="date" name="date" required min={today} suppressHydrationWarning /></label>
      <label className="field">{form.reason}<textarea name="reason" rows={3} maxLength={300} /></label>
      <label className="flex gap-3 text-sm"><input type="checkbox" required className="mt-1 size-4 accent-brand" />{form.consent}</label>
      <button type="submit" className="btn-primary justify-center">{form.submit}</button>
      <p className="text-sm text-muted">{form.note}</p>
    </form>
  );
}
