import { useState } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, Check, Clapperboard, Compass, Link2, MapPinned, MessageCircle, Route, Users } from "lucide-react";
import landscapeUrl from "@/assets/tour-travel-landscape.webp";
import friendsUrl from "@/assets/tour-friends.webp";
import coastUrl from "@/assets/tour-coast.webp";
import { Link } from "@/lib/wouter";
import { Lock } from "lucide-react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { jeepGarut, jeepSellPrice, formatRupiah } from "@/data/jeep-garut";
import { tourTravel, travelEditorial as content, tourTravelConsultUrl } from "@/data/tour-travel";

const icons = [Compass, Users, MapPinned, Route];
const photos = [landscapeUrl, coastUrl, friendsUrl];
const bonusIcons: Record<string, typeof Compass> = { "dokumentasi-digital": Link2, "live-report": Clapperboard };
const inputClass = "min-h-12 min-w-0 w-full rounded-md border border-input bg-background px-3 text-base text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

export default function TourTravelPage() {
  const [service, setService] = useState(tourTravel.services[0]?.title ?? "");
  const [destination, setDestination] = useState("");
  const [participants, setParticipants] = useState("");
  const [date, setDate] = useState("");
  const [notes, setNotes] = useState("");
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  const consult = (title: string) => { setService(title); scrollTo("travel-konsultasi"); };

  return <Layout>
    <main className="travel-page travel-public bg-background text-foreground">
      <section className="travel-hero travel-public-hero relative isolate overflow-hidden" data-no-deer>
        <img src={landscapeUrl} alt="Ilustrasi lanskap perkebunan teh dan pegunungan Jawa Barat" className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
        <div className="travel-hero-shade absolute inset-0 -z-10" />
        <div className="travel-hero-inner mx-auto max-w-6xl px-5 sm:px-8">
          <p className="travel-hero-brand flex items-center gap-2 text-xs font-semibold"><Compass className="size-5" />NEMPO · {tourTravel.status}</p>
          <h1 className="travel-public-title mt-6 text-5xl font-semibold leading-[1.08] sm:text-6xl lg:text-7xl">{tourTravel.title}</h1>
          <p className="travel-hero-line mt-5 max-w-lg text-xl font-medium leading-snug sm:text-2xl">{content.heroLine}</p>
          <p className="mt-4 max-w-lg text-sm leading-6 sm:text-base sm:leading-7">{content.heroDescription}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button size="lg" className="travel-hero-cta" onClick={() => consult(service)}>{content.heroButton}<ArrowUpRight /></Button>
            <Button variant="ghost" className="travel-hero-secondary" onClick={() => scrollTo("travel-inspirasi")}>Lihat inspirasi<ArrowDown /></Button>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium">
            {["Rute fleksibel", "Untuk keluarga & rombongan", "Konsultasi langsung"].map(label => <span key={label} className="flex items-center gap-1.5"><Check className="size-3.5" />{label}</span>)}
          </div>
          <p className="travel-hero-location mt-8 flex items-center gap-2 text-xs"><MapPinned className="size-4" />Berangkat dari ide. Pulang dengan cerita.</p>
        </div>
      </section>

      <div className="travel-promise-band" data-no-deer>
        <div className="mx-auto grid max-w-6xl grid-cols-3 gap-3 px-5 py-6 sm:px-8 sm:py-8">
          {[{ icon: Route, title: "Trip sesuai kamu", note: "Rute & agenda fleksibel" }, { icon: Users, title: "Seru bareng tim", note: "Keluarga hingga gathering" }, { icon: Clapperboard, title: "Cerita ikut pulang", note: "Bonus dokumentasi digital" }].map(item => <div key={item.title} className="travel-promise flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3"><item.icon className="size-5 shrink-0 text-primary" strokeWidth={1.5} /><div><p className="text-xs font-semibold sm:text-sm">{item.title}</p><p className="mt-1 hidden text-xs text-muted-foreground sm:block">{item.note}</p></div></div>)}
        </div>
      </div>

      <section id="travel-inspirasi" className="travel-public-section mx-auto max-w-6xl scroll-mt-24 px-5 sm:px-8" data-no-deer>
        <p className="text-xs font-bold tracking-wide text-primary">{content.inspirationLabel}</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">{content.inspirationTitle}</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{content.inspirationDescription}</p>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {content.inspirations.map((item, index) => <article key={index} className="travel-item travel-inspiration flex flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground">
            <div className="travel-inspiration-photo relative aspect-[4/3] overflow-hidden">
              <img src={photos[index] ?? landscapeUrl} alt={`Ilustrasi ${item.title.toLowerCase()}`} className="travel-image h-full w-full object-cover" loading="lazy" width={1200} height={800} />
              <span className="travel-photo-caption absolute bottom-3 left-3 rounded-sm px-2.5 py-1.5 text-xs font-medium">{item.tag}</span>
              <span className="travel-photo-number absolute right-4 top-4 text-sm font-medium">0{index + 1}</span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm font-medium text-primary">{item.subtitle}</p>
              <p className="mb-5 mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
              <Button variant="ghost" className="mt-auto w-full justify-between border-t border-border px-0 text-primary" onClick={() => { setDestination(item.destination); consult(index === 2 ? tourTravel.services[1]?.title ?? service : service); }}>Rencanakan trip ini<ArrowUpRight /></Button>
            </div>
          </article>)}
        </div>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">{content.photoNote}</p>
      </section>

      <section className="travel-services-band border-y border-border bg-secondary text-secondary-foreground" data-no-deer>
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <p className="text-xs font-bold tracking-wide text-primary">{content.serviceLabel}</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight">{tourTravel.servicesTitle}</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{content.serviceIntro}</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tourTravel.services.map((item, index) => {
              const Icon = icons[index] ?? Compass;
              return <article key={index} className="travel-service flex flex-col p-5">
                <div className="flex items-center justify-between"><span className="travel-service-icon grid size-12 place-items-center rounded-lg"><Icon className="size-6" strokeWidth={1.5} /></span><span className="text-xs font-medium text-muted-foreground">0{index + 1}</span></div>
                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                <span className="mt-3 text-xs font-medium text-primary">{content.serviceTags[index]}</span>
                <p className="mb-5 mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
                <Button variant="ghost" className="mt-auto justify-between border-t border-border px-0" onClick={() => consult(item.title)}>Tanya perjalanan<ArrowRight /></Button>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="travel-public-section mx-auto max-w-6xl px-5 sm:px-8" data-no-deer>
        <div className="grid gap-8 md:grid-cols-[1fr_1.3fr]">
          <div><p className="travel-section-label text-xs font-semibold text-primary">DARI IDE JADI PERJALANAN</p><h2 className="mt-4 text-3xl font-semibold leading-tight">{content.planningTitle}</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{content.planningDescription}</p></div>
          <ol className="travel-planning space-y-6">{content.steps.map((step, index) => <li key={index} className="relative flex gap-4"><span className="travel-step-number flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold">0{index + 1}</span><div className="flex-1 border-b border-border pb-5"><h3 className="text-lg font-semibold">{step.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p></div></li>)}</ol>
        </div>
      </section>

      <section id="travel-jeep" className="travel-public-section mx-auto max-w-6xl scroll-mt-24 px-5 sm:px-8" data-no-deer>
        <p className="travel-section-label text-xs font-semibold text-primary">{jeepGarut.label}</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">{jeepGarut.title}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{jeepGarut.description}</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {jeepGarut.trips.map((trip, i) => <article key={trip.name} className="relative flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm">
            {trip.recommended && <span className="absolute right-4 top-4 rounded-full bg-primary px-2.5 py-1 text-[11px] font-semibold text-primary-foreground">Rekomendasi</span>}
            <span className="text-xs font-semibold text-muted-foreground">0{i + 1} · {trip.hours} jam</span>
            <h3 className="mt-2 pr-24 text-lg font-semibold">{trip.name}</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-muted-foreground">{trip.description}</p>
            <p className="mt-4 text-xl font-bold text-primary">{formatRupiah(jeepSellPrice(trip.vendor))}<span className="text-sm font-medium text-muted-foreground">/orang</span></p>
          </article>)}
        </div>
        <div className="mt-6 grid gap-6 rounded-2xl border border-border bg-card p-5 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h3 className="font-semibold">Sudah termasuk</h3>
            <ul className="mt-3 space-y-2 text-sm">{jeepGarut.facilities.map(f => <li key={f} className="flex gap-2"><Check className="mt-0.5 size-4 shrink-0 text-primary" />{f}</li>)}</ul>
            <p className="mt-4 text-xs font-semibold text-primary">{jeepGarut.minimum}</p>
          </div>
          <div>
            <h3 className="font-semibold">{jeepGarut.addonsTitle}</h3>
            <ul className="mt-3 divide-y divide-border text-sm">{jeepGarut.addons.map(a => <li key={a.name} className="grid grid-cols-[minmax(0,1fr)_auto] gap-3 py-2"><span className="min-w-0">{a.name} <span className="text-xs text-muted-foreground">· {a.note}</span></span><span className="font-semibold">{formatRupiah(jeepSellPrice(a.vendor))}{a.perPerson ? "/orang" : ""}</span></li>)}</ul>
          </div>
        </div>
      </section>

      <section className="travel-public-bonus" data-no-deer>
        <div className="travel-public-section mx-auto max-w-6xl px-5 sm:px-8">
        <p className="text-xs font-bold tracking-wide text-primary">{content.bonusLabel}</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight sm:text-4xl">{content.bonusTitle}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{content.bonusDescription}</p>
        <div className="travel-bonus-panel mt-8 grid gap-8 md:grid-cols-2" data-no-deer>
          {content.bonus.map((item) => { const Icon = bonusIcons[item.id] ?? Link2; return <article key={item.id} className="flex gap-4">
            <span className="travel-bonus-icon grid size-11 shrink-0 place-items-center rounded-xl"><Icon className="size-5" strokeWidth={1.75} /></span>
            <div>
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{item.description}</p>
              <p className="travel-bonus-note mt-3 text-xs leading-5">{item.detail}</p>
            </div>
          </article>; })}
        </div>
        </div>
      </section>

      <section id="travel-konsultasi" className="travel-consult-band scroll-mt-24 border-b border-border bg-secondary text-secondary-foreground" data-no-deer>
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 sm:py-14 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-wide text-primary">{content.formLabel}</p>
            <h2 className="mt-4 text-3xl font-bold">{tourTravel.consultationTitle}</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">{tourTravel.consultationDescription}</p>
            <img src={friendsUrl} alt="Ilustrasi teman berjalan bersama di jalur pegunungan" width={1200} height={800} loading="lazy" className="mt-6 hidden aspect-[3/2] w-full rounded-lg object-cover md:block" />
            <p className="mt-5 flex items-center gap-2 text-sm font-medium text-primary"><MessageCircle className="size-4 shrink-0" />{content.formNote}</p>
          </div>
          <form className="travel-consult-form min-w-0 space-y-4" onSubmit={event => { event.preventDefault(); window.open(tourTravelConsultUrl(service, destination, participants, date, notes), "_blank", "noopener,noreferrer"); }}>
            <div><label htmlFor="travel-service" className="mb-2 block text-sm font-semibold">Jenis perjalanan</label><select id="travel-service" className={inputClass} value={service} onChange={event => setService(event.target.value)}>{tourTravel.services.map((item, index) => <option key={index}>{item.title}</option>)}</select></div>
            <div><label htmlFor="travel-destination" className="mb-2 block text-sm font-semibold">Tujuan perjalanan</label><input id="travel-destination" className={inputClass} placeholder="Tujuan pilihanmu atau masih ingin diskusi" value={destination} maxLength={150} onChange={event => setDestination(event.target.value)} /></div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="min-w-0"><label htmlFor="travel-participants" className="mb-2 block text-sm font-semibold">Perkiraan peserta</label><input id="travel-participants" className={inputClass} placeholder="Contoh: 20 orang" value={participants} maxLength={80} onChange={event => setParticipants(event.target.value)} /></div>
              <div className="min-w-0"><label htmlFor="travel-date" className="mb-2 block text-sm font-semibold">Rencana tanggal (opsional)</label><input id="travel-date" type="date" className={inputClass} value={date} onChange={event => setDate(event.target.value)} /></div>
            </div>
            <div><label htmlFor="travel-notes" className="mb-2 block text-sm font-semibold">Catatan (opsional)</label><textarea id="travel-notes" className="w-full rounded-md border border-input bg-background p-3 text-base text-foreground focus-visible:outline-primary" placeholder="Kebutuhan kegiatan, titik berangkat, atau anggaran…" rows={3} maxLength={2000} value={notes} onChange={event => setNotes(event.target.value)} /></div>
            <Button type="submit" size="lg" className="w-full"><MessageCircle />{tourTravel.button}<ArrowRight /></Button>
            <p className="text-xs leading-5 text-muted-foreground">{tourTravel.note}</p>
          </form>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="travel-client-entry flex flex-col gap-5 border-y border-border py-7 sm:flex-row sm:items-center sm:justify-between" data-no-deer>
          <div><p className="flex items-center gap-2 text-xs font-bold tracking-wide text-primary"><Lock className="size-4" />KHUSUS KLIEN</p><h2 className="mt-2 text-2xl font-bold">Rencana & harga perjalanan Anda</h2><p className="mt-1 text-sm text-muted-foreground">Sudah berkonsultasi? Buka proposal dengan kode akses dari tim Nempo.</p></div>
          <Button asChild size="lg"><Link href="/tour-travel/klien">Masukkan kode akses<ArrowRight /></Link></Button>
        </div>
      </section>

      <section className="travel-faq mx-auto grid max-w-6xl gap-6 px-5 pb-14 sm:px-8 md:grid-cols-[1fr_1.3fr]" data-no-deer>
        <div><p className="text-xs font-bold tracking-wide text-primary">TANYA JAWAB</p><h2 className="mt-3 text-3xl font-bold leading-tight">{content.faqTitle}</h2></div>
        <Accordion type="single" collapsible>{content.faqs.map((item, index) => <AccordionItem key={index} value={`faq-${index}`} className="border-border"><AccordionTrigger className="text-left text-base font-semibold">{item.question}</AccordionTrigger><AccordionContent className="text-sm leading-7 text-muted-foreground">{item.answer}</AccordionContent></AccordionItem>)}</Accordion>
      </section>
    </main>
  </Layout>;
}
