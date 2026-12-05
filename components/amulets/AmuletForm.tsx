"use client";

import { useState } from "react";
import { kavachas, sleeves } from "@/content/amulets";
import { site } from "@/content/site";

export default function AmuletForm() {
  const [picked, setPicked] = useState<string[]>([]);
  const [sleeve, setSleeve] = useState<string>(sleeves[0]);
  const [f, setF] = useState({ name: "", date: "", time: "", place: "", notes: "" });

  const toggle = (n: string) =>
    setPicked((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setF({ ...f, [k]: e.target.value });

  const message = [
    "Namaste, I would like to enquire about a Kavacha amulet.",
    `Name: ${f.name}`,
    `Amulet(s): ${picked.join(", ") || "Not decided — need guidance"}`,
    `Sleeve: ${sleeve}`,
    `Birth date: ${f.date}`,
    `Birth time: ${f.time}`,
    `Birth place: ${f.place}`,
    f.notes && `Notes: ${f.notes}`,
  ]
    .filter(Boolean)
    .join("\n");

  const wa = `https://wa.me/${(site.contact.whatsapp ?? "").replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
  const mail = `mailto:${site.contact.email}?subject=${encodeURIComponent("Kavacha amulet enquiry")}&body=${encodeURIComponent(message)}`;
  const ready = f.name.trim() && f.date && f.place.trim();

  const input =
    "w-full border border-hairline bg-paper px-3 py-2.5 text-ink rounded-sm focus:outline-none focus:border-maroon";

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (ready) window.open(wa, "_blank", "noopener,noreferrer");
      }}
      className="mx-auto grid max-w-2xl gap-5 text-left"
    >
      <fieldset className="grid gap-2">
        <legend className="mb-1 font-medium text-maroon">Choose amulet(s)</legend>
        {kavachas.map((k) => (
          <label key={k.name} className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={picked.includes(k.name)}
              onChange={() => toggle(k.name)}
              className="mt-1.5"
            />
            <span>{k.name} <span className="text-taupe">({k.kind})</span></span>
          </label>
        ))}
      </fieldset>

      <fieldset className="flex flex-wrap gap-5">
        <legend className="mb-1 font-medium text-maroon">Sleeve metal</legend>
        {sleeves.map((s) => (
          <label key={s} className="flex items-center gap-2">
            <input type="radio" name="sleeve" checked={sleeve === s} onChange={() => setSleeve(s)} />
            {s}
          </label>
        ))}
      </fieldset>

      <label className="grid gap-1">Full name
        <input required className={input} value={f.name} onChange={set("name")} autoComplete="name" />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="grid gap-1">Birth date
          <input required type="date" className={input} value={f.date} onChange={set("date")} />
        </label>
        <label className="grid gap-1">Birth time (if known)
          <input type="time" className={input} value={f.time} onChange={set("time")} />
        </label>
      </div>
      <label className="grid gap-1">Birth place
        <input required className={input} value={f.place} onChange={set("place")} />
      </label>
      <label className="grid gap-1">Anything you would like to share
        <textarea rows={3} className={input} value={f.notes} onChange={set("notes")} />
      </label>

      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={!ready} className="btn btn-primary disabled:opacity-50">
          Send on WhatsApp
        </button>
        <a href={ready ? mail : undefined} aria-disabled={!ready} className="btn btn-ghost">
          Send by email
        </a>
      </div>
      <p className="text-sm text-taupe">
        This opens WhatsApp or your email app with your details filled in. Price and
        delivery time are shared after we speak.
      </p>
    </form>
  );
}
