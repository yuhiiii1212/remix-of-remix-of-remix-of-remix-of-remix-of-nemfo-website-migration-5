import { useState } from "react";
import { Lock, LockOpen, MapPinned, BedDouble, Bus, Compass, CircleCheck, ShoppingBag, Check, Award, X, Link2, Clapperboard, Camera, Drum, Guitar, Mic, MicVocal, Music2 } from "lucide-react";
import landscapeUrl from "@/assets/tour-travel-landscape.webp";
import { Button } from "@/components/ui/button";
import { openTravelPlan } from "@/lib/travel-plan.functions";
import { packageTotal, busTotal, lineTotal, planTotals, type TravelPlan } from "@/lib/travel-plan-cost";

const rp = (n: number) => "Rp " + n.toLocaleString("id-ID");

export function ClientPlan() {
  const [code, setCode] = useState("");
  const [plan, setPlan] = useState<TravelPlan | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setError("");
    try { const r = await openTravelPlan({ data: { code } }); if (r.plan) setPlan(r.plan); else setError("Kode tidak cocok. Tanyakan kode ke tim Nempo."); }
    catch { setError("Gagal membuka. Coba lagi."); } finally { setBusy(false); }
  };

  return <section id="travel-klien" className="mx-auto min-h-[70vh] max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
    <p className="flex items-center gap-2 text-xs font-bold tracking-wide text-primary">{plan ? <LockOpen className="size-4" /> : <Lock className="size-4" />}RENCANA & HARGA KLIEN</p>
    {!plan ? <div className="mt-3 max-w-xl">
      <h2 className="text-3xl font-bold leading-tight">Perencanaan dan harga khusus klien</h2>
      <p className="mt-3 text-sm leading-6 text-muted-foreground">Halaman ini hanya untuk klien yang sudah berkonsultasi. Masukkan kode akses dari tim Nempo.</p>
      <form onSubmit={submit} className="mt-5 flex gap-2">
        <label htmlFor="travel-code" className="sr-only">Kode akses</label>
        <input id="travel-code" inputMode="numeric" autoComplete="off" maxLength={40} value={code} onChange={e => setCode(e.target.value)} placeholder="Kode akses" className="min-h-12 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-base" />
        <Button type="submit" size="lg" disabled={busy || !code.trim()}>{busy ? "Membuka…" : "Buka"}</Button>
      </form>
      {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
    </div> : <PlanView plan={plan} />}
  </section>;
}

function PlanView({ plan }: { plan: TravelPlan }) {
  const totals = planTotals(plan);
  return <div className="mt-3">
    <div className="travel-hero relative isolate overflow-hidden rounded-xl">
      <img src={landscapeUrl} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="travel-hero-shade absolute inset-0 -z-10" />
      <div className="p-6 sm:p-10">
        <p className="text-xs font-bold tracking-wide">PROPOSAL KHUSUS · {plan.client.toUpperCase()}</p>
        <h2 className="mt-3 text-3xl font-black leading-tight sm:text-5xl">{plan.title}</h2>
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">{[plan.dates, `${plan.pax} pax`, "Garut, Jawa Barat"].map(t => <span key={t} className="travel-photo-caption rounded-sm px-2.5 py-1.5">{t}</span>)}</div>
        <p className="mt-4 text-xs">{plan.status}</p>
      </div>
    </div>

    <h3 className="mt-8 text-xl font-bold">Pilihan konsep acara</h3>
    <div className="mt-3 grid gap-4 md:grid-cols-3">{plan.concepts.map((c, i) => <article key={c.name} className="flex flex-col rounded-lg border border-border bg-card p-5">
      <span className={`w-fit rounded-sm px-2 py-1 text-xs font-medium ${i % 2 === 0 ? "travel-label-warm" : "travel-label-sky"}`}>{c.mood}</span>
      <p className="mt-3 text-lg font-bold">{c.name}</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{c.description}</p>
      <ul className="mt-4 space-y-1.5 text-sm">{c.highlights.map(h => <li key={h} className="flex gap-2"><CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={1.75} />{h}</li>)}</ul>
    </article>)}</div>

    <div className="mt-6 grid gap-4 md:grid-cols-3">{plan.itinerary.map(d => <article key={d.day} className="rounded-lg border border-border bg-card p-5">
      <h3 className="flex items-center gap-2 font-bold"><MapPinned className="size-4 text-primary" />{d.day}</h3>
      <ul className="mt-3 space-y-2 text-sm leading-6 text-muted-foreground">{d.items.map(i => <li key={i}>• {i}</li>)}</ul>
    </article>)}</div>

    <div className="mt-6 grid gap-4 md:grid-cols-3">
      <Info icon={BedDouble} title="Penginapan" text={plan.rooms} />
      <Info icon={Compass} title="Rekomendasi aktivitas tambahan" text={plan.extraActivities.join(" · ")} />
      <Info icon={ShoppingBag} title="Tempat oleh-oleh" text={plan.souvenir} />
    </div>

    <h3 className="mt-8 text-xl font-bold">Pilihan paket</h3>
    <p className="mt-1 text-sm text-muted-foreground">Semua paket sudah termasuk penginapan, rafting, offroad, makan, gala dinner, dan tour leader. Bedanya di transport dan tambahan.</p>
    <div className="mt-6 grid gap-6 md:grid-cols-3 md:items-start">{plan.packages.map(p => <PackageCard key={p.id} plan={plan} pkg={p} />)}</div>

    <h3 className="mt-8 flex items-center gap-2 text-xl font-bold"><Award className="size-5 text-primary" />Kenapa bersama Nempo</h3>
    <ul className="mt-3 grid gap-3 sm:grid-cols-2">{plan.advantages.map(a => <li key={a} className="flex gap-2 rounded-lg border border-border bg-card p-4 text-sm"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{a}</li>)}</ul>

    {plan.bonus?.length ? <section className="mt-10">
      <p className="text-xs font-bold tracking-wide text-primary">BONUS DARI NEMPO</p>
      <h3 className="mt-2 text-2xl font-black leading-tight">Dokumentasi yang langsung bisa dipakai tim</h3>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Agency lain biasanya mengirim file mentah beberapa hari setelah acara. Nempo merapikannya jadi satu halaman website dan merilis laporan di hari yang sama.</p>
      <div className="travel-bonus-panel mt-5 grid gap-6 rounded-2xl p-5 sm:p-7 md:grid-cols-2" data-no-deer>
        {plan.bonus.map(b => { const Icon = BONUS_ICONS[b.id] ?? Camera; return <article key={b.id} className="flex gap-4">
          <span className="travel-bonus-icon grid size-11 shrink-0 place-items-center rounded-xl"><Icon className="size-5" strokeWidth={1.75} /></span>
          <div>
            <p className="text-base font-bold">{b.title}</p>
            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{b.description}</p>
            <p className="travel-bonus-note mt-3 text-xs leading-5">{b.detail}</p>
          </div>
        </article>; })}
      </div>
    </section> : null}

    {plan.entertainment?.length || plan.mcOptions?.length ? <section className="mt-10">
      <p className="text-xs font-bold tracking-wide text-primary">PILIHAN HIBURAN & MC</p>
      <h3 className="mt-2 text-2xl font-black leading-tight">Hiburan dan pembawa acara sesuai suasana acara</h3>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Pilih salah satu pilihan di bawah. Formasi, durasi, dan biayanya tim Nempo sesuaikan dengan konsep acara dan anggaran yang diambil.</p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{plan.entertainment?.map(o => { const Icon = ENTERTAINMENT_ICONS[o.id] ?? Music2; return <article key={o.id} className="rounded-lg border border-border bg-card p-5">
        <span className="travel-bonus-icon grid size-10 place-items-center rounded-lg"><Icon className="size-5" strokeWidth={1.75} /></span>
        <p className="mt-3 font-bold">{o.name}</p>
        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{o.description}</p>
      </article>; })}</div>
      <h4 className="mt-7 flex items-center gap-2 text-lg font-bold"><Mic className="size-4 text-primary" />Pilihan MC</h4>
      <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{plan.mcOptions?.map(o => <article key={o.id} className="rounded-lg border border-border bg-card p-4">
        <p className="font-bold">{o.name}</p>
        <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{o.description}</p>
      </article>)}</div>
    </section> : null}

    <h3 className="mt-8 flex items-center gap-2 text-xl font-bold"><Bus className="size-5 text-primary" />Opsi bus</h3>
    <div className="mt-3 grid gap-4 sm:grid-cols-2">{plan.buses.map(b => <article key={b.id} className="rounded-lg border border-border bg-card p-5 text-sm">
      <p className="font-bold">{b.name}</p>
      <p className="mt-1 text-muted-foreground">Kapasitas {b.capacity} kursi/bus · butuh {b.buses} bus · {b.days} hari</p>
      <p className="mt-2 font-semibold">{rp(busTotal(b))}</p>
    </article>)}</div>

    <h3 className="mt-8 text-xl font-bold">Rincian biaya (di luar bus)</h3>
    <div className="mt-3 overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[560px] text-sm">
        <thead className="bg-secondary text-left"><tr><th className="p-3">Item</th><th className="p-3">Jumlah</th><th className="p-3 text-right">Harga</th><th className="p-3 text-right">Total</th></tr></thead>
        <tbody>{plan.costs.map(l => <tr key={l.item} className="border-t border-border"><td className="p-3"><p className="font-medium">{l.item}</p><p className="text-xs text-muted-foreground">{l.detail}</p></td><td className="p-3">{l.qty} {l.unit}</td><td className="p-3 text-right">{rp(l.price)}</td><td className="p-3 text-right font-medium">{rp(lineTotal(l))}</td></tr>)}</tbody>
      </table>
    </div>

    <h3 className="mt-8 text-xl font-bold">Simulasi total (termasuk fee pengelolaan {plan.feePercent}%)</h3>
    <div className="mt-3 grid gap-4 sm:grid-cols-3">{totals.map(t => <article key={t.id} className="rounded-lg border border-border bg-card p-5">
      <p className="text-sm font-semibold text-primary">{t.label}</p>
      <p className="mt-2 text-2xl font-black">{rp(t.total)}</p>
      <p className="mt-1 text-xs text-muted-foreground">≈ {rp(t.perPax)} / pax</p>
    </article>)}</div>
    <ul className="mt-5 space-y-1 text-xs leading-5 text-muted-foreground">{plan.notes.map(n => <li key={n}>* {n}</li>)}</ul>
  </div>;
}

function PackageCard({ plan, pkg }: { plan: TravelPlan; pkg: TravelPlan["packages"][number] }) {
  const t = packageTotal(plan, pkg);
  const allExtras = Array.from(new Set(plan.packages.flatMap(p => p.extras.map(e => e.item))));
  const rows: [string, number | null][] = [
    ["Akomodasi, kegiatan & gala dinner", t.base],
    [t.busName ? `${t.busName}` : "Transport bus", t.bus || null],
    ...allExtras.map(name => { const e = pkg.extras.find(x => x.item === name); return [name, e ? lineTotal(e) : null] as [string, number | null]; }),
    [`Fee pengelolaan ${plan.feePercent}%`, t.fee],
  ];
  return <article className={`relative flex flex-col overflow-hidden rounded-2xl border bg-card ${pkg.recommended ? "border-primary shadow-xl ring-2 ring-primary md:-mt-3" : "border-border shadow-sm"}`}>
    <div className={`p-6 ${pkg.recommended ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
      {pkg.recommended && <span className="mb-3 inline-block rounded-full bg-background px-3 py-1 text-xs font-bold text-primary">★ Paling direkomendasikan</span>}
      <p className="text-xl font-black">{pkg.name}</p>
      <p className="mt-1 text-sm opacity-80">{pkg.tagline}</p>
      <p className="mt-5 text-xs font-semibold uppercase tracking-wide opacity-80">Per orang</p>
      <p className="text-3xl font-black">{rp(t.perPax)}</p>
      <p className="mt-1 text-sm opacity-80">Total {plan.pax} pax: <b>{rp(t.total)}</b></p>
    </div>
    <div className="flex-1 p-6">
      <p className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Rincian harga</p>
      <ul className="mt-3 divide-y divide-border text-sm">{rows.map(([label, v]) => <li key={label} className={`flex items-start justify-between gap-3 py-2.5 ${v === null ? "text-muted-foreground" : ""}`}>
        <span className="flex gap-2">{v === null ? <X className="mt-0.5 size-4 shrink-0" /> : <Check className="mt-0.5 size-4 shrink-0 text-primary" />}<span className={v === null ? "line-through" : ""}>{label}</span></span>
        <span className="shrink-0 font-semibold">{v === null ? "—" : rp(v)}</span>
      </li>)}</ul>
      <div className="mt-2 flex justify-between border-t-2 border-foreground pt-3 font-black"><span>Total</span><span>{rp(t.total)}</span></div>
      <p className="mt-5 text-xs font-bold uppercase tracking-wide text-muted-foreground">Kelebihan paket</p>
      <ul className="mt-3 space-y-2 text-sm">{pkg.perks.map(k => <li key={k} className="flex gap-2"><CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" strokeWidth={1.75} />{k}</li>)}</ul>
    </div>
  </article>;
}

const BONUS_ICONS: Record<string, typeof Bus> = { "dokumentasi-digital": Link2, "live-report": Clapperboard };
const ENTERTAINMENT_ICONS: Record<string, typeof Bus> = { "bajidoran": Drum, "akustik": Guitar, "full-band": Music2, "dangdut": MicVocal };

function Info({ icon: Icon, title, text }: { icon: typeof Bus; title: string; text: string }) {
  return <article className="rounded-lg border border-border bg-card p-5"><h3 className="flex items-center gap-2 font-bold"><Icon className="size-4 text-primary" />{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p></article>;
}
