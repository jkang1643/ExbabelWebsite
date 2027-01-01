"use client";

import { useState } from "react";

const money = (value: number) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

function Field({ label, value, onChange, step = 1, min = 0, max = 100000 }: {
  label: string; value: number; onChange: (value: number) => void; step?: number; min?: number; max?: number;
}) {
  return <label className="block text-sm font-medium text-slate-700">
    {label}
    <input type="number" value={value} min={min} max={max} step={step}
      onChange={event => { const next = event.target.valueAsNumber; onChange(Number.isFinite(next) ? Math.max(min, Math.min(max, next)) : min); }}
      className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-900 focus:border-blue-600 focus:outline-blue-600"
    />
  </label>;
}

export default function TranslationCostCalculator() {
  const [hours, setHours] = useState(6);
  const [languages, setLanguages] = useState(3);
  const [aRate, setARate] = useState(15);
  const [aFees, setAFees] = useState(0);
  const [bRate, setBRate] = useState(10);
  const [bFees, setBFees] = useState(0);
  const [humanRate, setHumanRate] = useState(100);
  const [humanCount, setHumanCount] = useState(2);
  const [humanFees, setHumanFees] = useState(0);
  const languageHours = hours * languages;
  const aCost = hours * aRate + aFees;
  const bCost = languageHours * bRate + bFees;
  const humanCost = languageHours * humanCount * humanRate + humanFees;
  return <div className="space-y-6">
    <section aria-labelledby="agenda-heading" className="rounded-2xl border border-slate-200 p-6">
      <h2 id="agenda-heading" className="text-xl font-bold">Your agenda</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Field label="Total active room-hours (include concurrent rooms)" value={hours} onChange={setHours} step={0.5} max={10000} />
        <Field label="Target languages in each room" value={languages} onChange={v => setLanguages(Math.round(v))} min={1} max={200} />
      </div>
      <p aria-live="polite" className="mt-4 rounded-lg bg-blue-50 p-4 text-sm text-blue-900"><strong>{hours}</strong> broadcast room-hours · <strong>{languageHours}</strong> language-hours</p>
      <p className="mt-3 text-sm text-slate-600">If rooms need different numbers of languages, calculate each room separately and add the results.</p>
    </section>
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="rounded-2xl border border-slate-200 p-5 space-y-4">
        <h2 className="text-lg font-bold">AI: broadcast-hour quote</h2>
        <Field label="USD per broadcast hour" value={aRate} onChange={setARate} step={0.01} />
        <Field label="Fixed fees or minimum charges not in rate (USD)" value={aFees} onChange={setAFees} step={0.01} />
        <p className="border-t pt-4 text-2xl font-bold" aria-live="polite">{money(aCost)}</p>
        <p className="text-sm text-slate-600">Room-hours × rate + fixed fees</p>
      </section>
      <section className="rounded-2xl border border-slate-200 p-5 space-y-4">
        <h2 className="text-lg font-bold">AI: language-hour quote</h2>
        <Field label="USD per language-hour" value={bRate} onChange={setBRate} step={0.01} />
        <Field label="Fixed fees or minimum charges not in rate (USD)" value={bFees} onChange={setBFees} step={0.01} />
        <p className="border-t pt-4 text-2xl font-bold" aria-live="polite">{money(bCost)}</p>
        <p className="text-sm text-slate-600">Room-hours × languages × rate + fixed fees</p>
      </section>
      <section className="rounded-2xl border border-slate-200 p-5 space-y-4">
        <h2 className="text-lg font-bold">Human interpretation quote</h2>
        <Field label="USD per interpreter-hour" value={humanRate} onChange={setHumanRate} step={0.01} />
        <Field label="Interpreters billed per language" value={humanCount} onChange={v => setHumanCount(Math.round(v))} min={1} max={10} />
        <Field label="Equipment, travel and other fixed fees (USD)" value={humanFees} onChange={setHumanFees} step={0.01} />
        <p className="border-t pt-4 text-2xl font-bold" aria-live="polite">{money(humanCost)}</p>
        <p className="text-sm text-slate-600">Language-hours × interpreters × hourly rate + fixed fees</p>
      </section>
    </div>
    <p className="text-sm text-slate-600 leading-relaxed">These are illustrative inputs, not Exbabel or market quotes. Enter actual billable rates, including minimums, setup, rehearsals and support. For a package quote, enter zero for the hourly rate and the total package cost under fixed fees. Pricing alone does not determine the suitability of AI or professional interpretation.</p>
  </div>;
}
