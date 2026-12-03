"use client";
import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";

export default function ContactForm({ locale, productName, whatsappHref }: { locale: Locale; productName?: string; whatsappHref: string }) {
  const d = t(locale).contact;
  const [state, setState] = useState<"idle" | "sending" | "ok" | "err">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    setState("sending");
    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(fd.entries())),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setState("ok");
    } catch {
      setState("err");
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate={false}>
      <label className="lbl" htmlFor="f-name">{d.name}</label>
      <input className="input" id="f-name" name="name" required maxLength={120} autoComplete="name" />
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
        <div style={{ flex: "1 1 220px" }}>
          <label className="lbl" htmlFor="f-phone">{d.phone}</label>
          <input className="input" id="f-phone" name="phone" type="tel" required maxLength={40} autoComplete="tel" inputMode="tel" aria-describedby="f-phone-help" />
          <p className="note" id="f-phone-help" style={{ marginTop: 4 }}>{d.phoneHelp}</p>
        </div>
        <div style={{ flex: "1 1 220px" }}>
          <label className="lbl" htmlFor="f-email">{d.email}</label>
          <input className="input" id="f-email" name="email" type="email" maxLength={160} autoComplete="email" />
        </div>
      </div>
      <label className="lbl" htmlFor="f-interest">{d.need}</label>
      <select className="input" id="f-interest" name="interest" defaultValue={productName ? "products" : "products"}>
        {Object.entries(d.interests).map(([k, v]) => (<option key={k} value={k}>{v}</option>))}
      </select>
      {productName && (
        <>
          <input type="hidden" name="productName" value={productName} />
          <p className="note" style={{ marginTop: 6 }}>{d.aboutProduct}: {productName}</p>
        </>
      )}
      <label className="lbl" htmlFor="f-message">{d.message}</label>
      <textarea className="input" id="f-message" name="message" required maxLength={4000} />
      <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <div style={{ marginTop: 28 }}>
        <button className="btn" type="submit" disabled={state === "sending"}>{state === "sending" ? d.sending : d.send}</button>
      </div>
      <div aria-live="polite">
        {state === "ok" && <p className="msg-ok"><strong>{d.ok}</strong></p>}
        {state === "err" && <p className="msg-err">{d.fail} <a href={whatsappHref} target="_blank" rel="noopener noreferrer" style={{ textDecoration: "underline" }}>WhatsApp</a></p>}
      </div>
    </form>
  );
}
