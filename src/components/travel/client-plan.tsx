import { useEffect, useState } from "react";
import { Lock, LockOpen, MapPinned, BedDouble, Bus, Compass, CircleCheck, ShoppingBag, Check, Award, X, Link2, Clapperboard, Camera, Drum, Guitar, Mic, MicVocal, Music2, Wallet, CalendarClock, ScrollText } from "lucide-react";
import landscapeUrl from "@/assets/tour-travel-landscape.webp";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { openTravelPlan } from "@/lib/travel-plan.functions";
import { packageContents, packageTotal, packagePayment, busTotal, lineTotal, planTotals, type TravelPlan } from "@/lib/travel-plan-cost";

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
    {plan.payment ? <p className="mt-3 text-xs leading-5 text-muted-foreground">Jadwal di atas masih rancangan — rundown resmi dengan jam pasti, nama vendor, dan kontak lapangan dikirim setelah DP diterima.</p> : null}

    <div className="mt-6 grid gap-4 md:grid-cols-3">
      <Info icon={BedDouble} title="Penginapan" text={plan.rooms} />
      <Info icon={Compass} title="Rekomendasi aktivitas tambahan" text={plan.extraActivities.join(" · ")} />
      <Info icon={ShoppingBag} title="Tempat oleh-oleh" text={plan.souvenir} />
    </div>

    <section className="mt-8" aria-labelledby="travel-pricelist" data-no-deer>
      <p className="text-xs font-bold tracking-wide text-primary">PRICELIST & KELENGKAPAN ACARA</p>
      <h3 id="travel-pricelist" className="mt-2 text-2xl font-bold">Beda paket, beda yang didapat</h3>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">Hemat berisi kebutuhan inti tanpa bus. Nyaman menambah bus pariwisata dan fotografer. Premium menggunakan bus legrest, dokumentasi foto + video, merchandise, serta team building. Rincian berikut mengikuti perkiraan biaya saat ini.</p>
      <PackageCarousel plan={plan} />
      <div className="mt-6 border-y border-border py-6">
        <h4 className="flex items-center gap-2 font-bold"><CircleCheck className="size-5 text-primary" />Kebutuhan acara yang masih perlu dikonfirmasi</h4>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Belum tercantum sebagai biaya tersendiri atau spesifikasinya belum ditetapkan. Tidak otomatis termasuk dalam harga paket.</p>
        <ul className="mt-4 grid gap-x-8 gap-y-3 text-sm leading-6 sm:grid-cols-2">
          {[
            "Ruang rapat, kapasitas, susunan kursi, dan durasi pemakaian.",
            "Proyektor / LED, layar, mikrofon rapat, dan operator teknis.",
            "Panggung, lighting, dekorasi tambahan, serta kebutuhan listrik.",
            "Coffee break, snack, air mineral, dan kebutuhan menu khusus.",
            "Formasi pria / wanita untuk MC; penambahan MC di luar 1 orang dihitung terpisah.",
            "Pilihan hiburan pengganti, jumlah pemain, durasi, dan kebutuhan sound system.",
            "Tim medis / P3K, cakupan asuransi selain rafting, dan rencana cuaca buruk.",
            "Jumlah hasil dokumentasi, jadwal live report, serta masa akses website bonus.",
          ].map(item => <li key={item} className="flex gap-2"><Compass className="mt-1 size-4 shrink-0 text-muted-foreground" /><span>{item}</span></li>)}
        </ul>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">Belanja oleh-oleh pribadi dan tiket aktivitas tambahan di luar rincian paket belum termasuk. Konsep dekorasi, pilihan aktivitas, hiburan, dan MC di halaman ini adalah opsi penyesuaian, bukan seluruhnya fasilitas bawaan.</p>
      </div>
    </section>

    {plan.payment ? <PaymentSection plan={plan} /> : null}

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

function PackageCarousel({ plan }: { plan: TravelPlan }) {
  const [api, setApi] = useState<CarouselApi>();
  const [position, setPosition] = useState({ current: 1, total: 1 });
  useEffect(() => {
    if (!api) return;
    const update = () => setPosition({ current: api.selectedScrollSnap() + 1, total: api.scrollSnapList().length });
    update();
    api.on("select", update);
    api.on("reInit", update);
    return () => { api.off("select", update); api.off("reInit", update); };
  }, [api]);
  return <Carousel setApi={setApi} opts={{ align: "start", slidesToScroll: 1 }} aria-label="Pilihan paket perjalanan" className="mt-5 min-w-0">
    <div className="mb-3 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
      <p className="min-w-0 text-sm font-medium text-muted-foreground" aria-live="polite">{position.current} / {position.total}</p>
      <div className="flex shrink-0 gap-2">
        <CarouselPrevious aria-label="Paket sebelumnya" title="Paket sebelumnya" className="static top-auto left-auto right-auto size-9 translate-y-0 rounded-md" />
        <CarouselNext aria-label="Paket berikutnya" title="Paket berikutnya" className="static top-auto left-auto right-auto size-9 translate-y-0 rounded-md" />
      </div>
    </div>
    <CarouselContent className="-ml-4 items-stretch py-1">
      {plan.packages.map(pkg => <CarouselItem key={pkg.id} className="basis-full pl-4 md:basis-1/2"><PackageCard plan={plan} pkg={pkg} /></CarouselItem>)}
    </CarouselContent>
  </Carousel>;
}

function PackageCard({ plan, pkg }: { plan: TravelPlan; pkg: TravelPlan["packages"][number] }) {
  const t = packageTotal(plan, pkg);
  const contents = packageContents(plan, pkg);
  const allExtras = Array.from(new Set(plan.packages.flatMap(p => p.extras.map(e => e.item))));
  const rows: [string, number | null][] = [
    ["Akomodasi, kegiatan & gala dinner", t.base],
    [t.busName ? `${t.busName}` : "Transport bus", t.bus || null],
    ...allExtras.map(name => { const e = pkg.extras.find(x => x.item === name); return [name, e ? lineTotal(e) : null] as [string, number | null]; }),
    [`Fee pengelolaan ${plan.feePercent}%`, t.fee],
  ];
  return <article aria-label={pkg.name} className={`relative flex h-[min(560px,78svh)] min-h-[440px] min-w-0 flex-col overflow-hidden rounded-lg border bg-card ${pkg.recommended ? "border-primary ring-1 ring-primary" : "border-border"}`}>
    <div className={`shrink-0 p-4 sm:p-5 ${pkg.recommended ? "bg-primary text-primary-foreground" : "bg-secondary text-secondary-foreground"}`}>
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2"><p className="min-w-0 text-lg font-black">{pkg.name}</p>{pkg.recommended && <Award aria-label="Direkomendasikan" className="size-5 shrink-0" />}</div>
      <p className="mt-1 text-xs opacity-80">{pkg.tagline}</p>
      <p className="mt-3 text-xs font-semibold uppercase tracking-wide opacity-80">Per orang</p>
      <p className="text-2xl font-black">{rp(t.perPax)}</p>
      <p className="mt-1 text-sm opacity-80">Total {plan.pax} pax: <b>{rp(t.total)}</b></p>
    </div>
    <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5">
      <h4 className="text-xs font-bold uppercase tracking-wide text-primary">Ringkasan fasilitas</h4>
      <ul className="mt-3 space-y-2 text-sm leading-5">
        {[
          contents.bus ? `${contents.bus.buses} ${contents.bus.name.toLowerCase()} · ${contents.bus.capacity} kursi/bus` : "Tanpa bus · transport diatur klien",
          "Hotel 2 malam + sarapan, rafting & offroad",
          "Makan siang, gala dinner, MC & hiburan",
          "Backdrop, photobooth & tour leader 3 hari",
          ...pkg.extras.map(line => line.item),
        ].map(item => <li key={item} className="flex min-w-0 gap-2"><CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" /><span className="min-w-0">{item}</span></li>)}
      </ul>
      <p className="mt-3 text-xs font-medium leading-5 text-primary">Bonus: website dokumentasi & live report hari yang sama.</p>
      <details className="mt-4 border-t border-border pt-3">
      <summary className="cursor-pointer text-sm font-bold text-foreground">Lihat fasilitas lengkap & pengecualian</summary>
      <h4 className="mt-4 text-xs font-bold uppercase tracking-wide text-primary">Sudah termasuk</h4>
      <ul className="mt-4 space-y-4 text-sm">
        <li className="flex gap-2"><Bus className="mt-0.5 size-4 shrink-0 text-primary" /><div><p className="font-semibold">{contents.bus ? contents.bus.name : "Transport diatur klien"}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">{contents.bus ? `${contents.bus.buses} bus × ${contents.bus.capacity} kursi · ${contents.bus.days} hari. Termasuk BBM, tol, parkir, dan driver.` : "Bus tidak termasuk harga Paket Hemat."}</p></div></li>
        {contents.included.map(line => <li key={line.item} className="flex gap-2"><CircleCheck className="mt-0.5 size-4 shrink-0 text-primary" /><div><p className="font-semibold">{line.item}</p><p className="mt-1 text-xs leading-5 text-muted-foreground">{line.qty} {line.unit} · {line.detail}</p></div></li>)}
      </ul>
      {plan.bonus?.length ? <div className="mt-5 border-t border-border pt-4"><h4 className="text-xs font-bold uppercase tracking-wide text-primary">Bonus Nempo</h4><ul className="mt-3 space-y-2 text-sm">{plan.bonus.map(b => <li key={b.id} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" /><span>{b.title}</span></li>)}</ul><p className="mt-2 text-xs leading-5 text-muted-foreground">Lingkup hasil dan jadwal terbit dikonfirmasi sebelum hari-H; bonus tidak menggantikan layanan foto / video yang tercantum dalam paket.</p></div> : null}
      {contents.excluded.length ? <div className="mt-5 border-t border-border pt-4"><h4 className="text-xs font-bold uppercase tracking-wide text-muted-foreground">Belum termasuk</h4><ul className="mt-3 space-y-2 text-sm text-muted-foreground">{contents.excluded.map(line => <li key={line.item} className="flex gap-2"><X className="mt-0.5 size-4 shrink-0" /><span>{line.item}</span></li>)}</ul></div> : null}
      </details>
      <details className="mt-5 border-t border-border pt-4">
      <summary className="cursor-pointer text-sm font-bold text-foreground">Rincian perhitungan harga</summary>
      <ul className="mt-3 divide-y divide-border text-sm">{rows.map(([label, v]) => <li key={label} className={`flex items-start justify-between gap-3 py-2.5 ${v === null ? "text-muted-foreground" : ""}`}>
        <span className="flex min-w-0 gap-2">{v === null ? <X className="mt-0.5 size-4 shrink-0" /> : <Check className="mt-0.5 size-4 shrink-0 text-primary" />}<span className={`break-words ${v === null ? "line-through" : ""}`}>{label}</span></span>
        <span className="shrink-0 font-semibold">{v === null ? "—" : rp(v)}</span>
      </li>)}</ul>
      <div className="mt-2 flex justify-between border-t-2 border-foreground pt-3 font-black"><span>Total</span><span>{rp(t.total)}</span></div>
      </details>
      <p className="mt-4 text-xs leading-5 text-muted-foreground">Perkiraan untuk {plan.pax} peserta, termasuk fee pengelolaan {plan.feePercent}%. Harga final menunggu konfirmasi vendor dan lingkup acara.</p>
    </div>
  </article>;
}

function PaymentSection({ plan }: { plan: TravelPlan }) {
  const terms = plan.payment;
  if (!terms) return null;
  const rows = plan.packages.map(pkg => ({ pkg, pay: packagePayment(plan, pkg) }));
  return <section className="mt-10" aria-labelledby="travel-payment" data-no-deer>
    <p className="text-xs font-bold tracking-wide text-primary">KETENTUAN PEMBAYARAN</p>
    <h3 id="travel-payment" className="mt-2 max-w-2xl text-2xl font-black leading-tight">Rundown resmi turun setelah DP diterima</h3>
    <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">{terms.rundownNote}</p>
    <div className="travel-bonus-panel mt-5 grid gap-5 rounded-2xl p-5 sm:p-7 sm:grid-cols-3" data-no-deer>
      <PayCard icon={Wallet} title={`DP ${terms.dpPercent}%`} text="Dibayar satu kali setelah salah satu paket di atas disetujui. Besarannya mengikuti total paket yang dipilih." />
      <PayCard icon={CalendarClock} title={`Pelunasan ${terms.balanceDue}`} text="Sisa pembayaran dibayar sekali, sebelum rombongan berangkat." />
      <PayCard icon={ScrollText} title="Rundown acara" text="Jam kegiatan, susunan acara, nama vendor, dan kontak lapangan menyusul begitu DP masuk." />
    </div>
    <div className="mt-5 hidden overflow-x-auto rounded-lg border border-border sm:block">
      <table className="w-full min-w-[560px] text-sm">
        <thead className="bg-secondary text-left"><tr><th className="p-3">Paket</th><th className="p-3 text-right">Total {plan.pax} pax</th><th className="p-3 text-right">DP {terms.dpPercent}%</th><th className="p-3 text-right">Pelunasan ({terms.balanceDue})</th></tr></thead>
        <tbody>{rows.map(({ pkg, pay }) => <tr key={pkg.id} className="border-t border-border">
          <td className="p-3"><p className="font-medium">{pkg.name}</p><p className="text-xs text-muted-foreground">≈ {rp(pay.dpPerPax)} DP per peserta</p></td>
          <td className="p-3 text-right">{rp(pay.total)}</td>
          <td className="p-3 text-right font-semibold text-primary">{rp(pay.dp)}</td>
          <td className="p-3 text-right">{rp(pay.balance)}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <ul className="mt-5 grid gap-3 sm:hidden">{rows.map(({ pkg, pay }) => <li key={pkg.id} className="rounded-lg border border-border bg-card p-4">
      <p className="font-bold">{pkg.name}</p>
      <p className="mt-1 text-xs leading-5 text-muted-foreground">Total {plan.pax} pax: {rp(pay.total)}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <div><p className="text-xs font-semibold uppercase tracking-wide text-primary">DP {terms.dpPercent}%</p><p className="text-lg font-black leading-tight">{rp(pay.dp)}</p></div>
        <div className="text-right"><p className="text-xs leading-5 text-muted-foreground">Pelunasan<br />{terms.balanceDue}</p><p className="mt-0.5 font-semibold">{rp(pay.balance)}</p></div>
      </div>
      <p className="mt-2 text-xs leading-5 text-muted-foreground">≈ {rp(pay.dpPerPax)} DP per peserta</p>
    </li>)}</ul>
    <p className="mt-3 text-xs leading-5 text-muted-foreground">DP dihitung dari total perkiraan tiap paket di halaman ini. Bila paket diubah, DP dan pelunasan dihitung ulang. Pembayaran dan konfirmasi paket dilakukan lewat kontak resmi Nempo.</p>
  </section>;
}

function PayCard({ icon: Icon, title, text }: { icon: typeof Bus; title: string; text: string }) {
  return <article className="flex gap-3">
    <span className="travel-bonus-icon grid size-10 shrink-0 place-items-center rounded-lg"><Icon className="size-5" strokeWidth={1.75} /></span>
    <div><p className="font-bold">{title}</p><p className="mt-1.5 text-sm leading-6 text-muted-foreground">{text}</p></div>
  </article>;
}

const BONUS_ICONS: Record<string, typeof Bus> = { "dokumentasi-digital": Link2, "live-report": Clapperboard };
const ENTERTAINMENT_ICONS: Record<string, typeof Bus> = { "bajidoran": Drum, "akustik": Guitar, "full-band": Music2, "dangdut": MicVocal };

function Info({ icon: Icon, title, text }: { icon: typeof Bus; title: string; text: string }) {
  return <article className="rounded-lg border border-border bg-card p-5"><h3 className="flex items-center gap-2 font-bold"><Icon className="size-4 text-primary" />{title}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{text}</p></article>;
}
