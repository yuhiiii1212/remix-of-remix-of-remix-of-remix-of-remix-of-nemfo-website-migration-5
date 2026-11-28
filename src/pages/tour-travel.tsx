import { useState } from "react";
import { ArrowDown, ArrowRight, Check, Clapperboard, Compass, Link2, MapPinned, MessageCircle, Route, Users } from "lucide-react";
import landscapeUrl from "@/assets/tour-travel-landscape.webp";
import friendsUrl from "@/assets/tour-friends.webp";
import coastUrl from "@/assets/tour-coast.webp";
import { Link } from "@/lib/wouter";
import { Lock } from "lucide-react";
import { Layout } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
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
    <main className="travel-page bg-background text-foreground">
      <section className="travel-hero relative isolate overflow-hidden">
        <img src={landscapeUrl} alt="Ilustrasi lanskap perkebunan teh dan pegunungan Jawa Barat" className="absolute inset-0 -z-20 h-full w-full object-cover" fetchPriority="high" />
        <div className="travel-hero-shade absolute inset-0 -z-10" />
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-16 lg:py-20">
          <p className="flex items-center gap-2 text-xs font-bold tracking-wide"><Compass className="size-4" />NEMPO · {tourTravel.status}</p>
          <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">{tourTravel.title}</h1>
          <p className="mt-3 max-w-lg text-xl font-semibold leading-snug sm:text-2xl">{content.heroLine}</p>
          <p className="mt-4 max-w-lg text-sm leading-6 sm:text-base sm:leading-7">{content.heroDescription}</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button size="lg" onClick={() => consult(service)}><MessageCircle />{content.heroButton}<ArrowRight /></Button>
            <Button variant="ghost" className="border border-current/40" onClick={() => scrollTo("travel-inspirasi")}>Lihat inspirasi<ArrowDown /></Button>
          </div>
          <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium">
            {["Rute fleksibel", "Untuk keluarga & rombongan", "Konsultasi langsung"].map(label => <span key={label} className="flex items-center gap-1.5"><Check className="size-3.5" />{label}</span>)}
          </div>
        </div>
      </section>

      <section id="travel-inspirasi" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-10 sm:px-8 sm:py-14">
        <p className="text-xs font-bold tracking-wide text-primary">{content.inspirationLabel}</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-bold leading-tight">{content.inspirationTitle}</h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{content.inspirationDescription}</p>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {content.inspirations.map((item, index) => <article key={index} className="travel-item flex flex-col overflow-hidden rounded-lg border border-border bg-card text-card-foreground">
            <div className="relative aspect-[3/2] overflow-hidden">
              <img src={photos[index] ?? landscapeUrl} alt={`Ilustrasi ${item.title.toLowerCase()}`} className="travel-image h-full w-full object-cover" loading="lazy" width={1200} height={800} />
              <span className="travel-photo-caption absolute bottom-3 left-3 rounded-sm px-2.5 py-1.5 text-xs font-medium">{item.tag}</span>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-xl font-bold">{item.title}</h3>
              <p className="mt-2 text-sm font-medium text-primary">{item.subtitle}</p>
              <p className="mb-5 mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
              <Button variant="outline" className="mt-auto w-full justify-between" onClick={() => { setDestination(item.destination); consult(index === 2 ? tourTravel.services[1]?.title ?? service : service); }}>Saya tertarik<ArrowRight /></Button>
            </div>
          </article>)}
        </div>
        <p className="mt-4 text-xs leading-5 text-muted-foreground">{content.photoNote}</p>
      </section>

      <section className="border-y border-border bg-secondary text-secondary-foreground">
        <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
          <p className="text-xs font-bold tracking-wide text-primary">{content.serviceLabel}</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight">{tourTravel.servicesTitle}</h2>
          <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground">{content.serviceIntro}</p>
          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {tourTravel.services.map((item, index) => {
              const Icon = icons[index] ?? Compass;
              return <article key={index} className="flex flex-col rounded-lg border border-border bg-card p-5 text-card-foreground">
                <div className="flex items-center justify-between"><Icon className="size-7 text-primary" /><span className="text-xs font-medium text-muted-foreground">0{index + 1}</span></div>
                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                <span className={`mt-3 w-fit rounded-sm px-2 py-1 text-xs font-medium ${index % 2 === 0 ? "travel-label-warm" : "travel-label-sky"}`}>{content.serviceTags[index]}</span>
                <p className="mb-5 mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
                <Button variant="ghost" className="mt-auto justify-between border-t border-border px-0" onClick={() => consult(item.title)}>Tanya perjalanan<ArrowRight /></Button>
              </article>;
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14" data-no-deer>
        <div className="grid gap-8 md:grid-cols-[1fr_1.3fr]">
          <div><Compass className="size-9 text-primary" /><h2 className="mt-4 text-3xl font-bold leading-tight">{content.planningTitle}</h2><p className="mt-4 text-sm leading-7 text-muted-foreground">{content.planningDescription}</p></div>
          <ol className="space-y-6">{content.steps.map((step, index) => <li key={index} className="flex gap-4"><span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary text-sm font-bold text-primary">0{index + 1}</span><div className="border-b border-border pb-5"><h3 className="text-lg font-bold">{step.title}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{step.description}</p></div></li>)}</ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <p className="text-xs font-bold tracking-wide text-primary">{content.bonusLabel}</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-black leading-tight">{content.bonusTitle}</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">{content.bonusDescription}</p>
        <div className="travel-bonus-panel mt-6 grid gap-6 rounded-2xl p-5 sm:p-7 md:grid-cols-2" data-no-deer>
          {content.bonus.map((item) => { const Icon = bonusIcons[item.id] ?? Link2; return <article key={item.id} className="flex gap-4">
            <span className="travel-bonus-icon grid size-11 shrink-0 place-items-center rounded-xl"><Icon className="size-5" strokeWidth={1.75} /></span>
            <div>
              <p className="text-base font-bold">{item.title}</p>
              <p className="mt-1.5 text-sm leading-6 text-muted-foreground">{item.description}</p>
              <p className="travel-bonus-note mt-3 text-xs leading-5">{item.detail}</p>
            </div>
          </article>; })}
        </div>
      </section>

      <section id="travel-konsultasi" className="scroll-mt-24 border-y border-border bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 sm:px-8 sm:py-14 md:grid-cols-2">
          <div>
            <p className="text-xs font-bold tracking-wide text-primary">{content.formLabel}</p>
            <h2 className="mt-4 text-3xl font-bold">{tourTravel.consultationTitle}</h2>
            <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">{tourTravel.consultationDescription}</p>
            <img src={friendsUrl} alt="Ilustrasi teman berjalan bersama di jalur pegunungan" width={1200} height={800} loading="lazy" className="mt-6 hidden aspect-[3/2] w-full rounded-lg object-cover md:block" />
            <p className="mt-5 flex items-center gap-2 text-sm font-medium text-primary"><MessageCircle className="size-4 shrink-0" />{content.formNote}</p>
          </div>
          <form className="min-w-0 space-y-4" onSubmit={event => { event.preventDefault(); window.open(tourTravelConsultUrl(service, destination, participants, date, notes), "_blank", "noopener,noreferrer"); }}>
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
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="flex items-center gap-2 text-xs font-bold tracking-wide text-primary"><Lock className="size-4" />KHUSUS KLIEN</p><h2 className="mt-2 text-2xl font-bold">Rencana & harga perjalanan Anda</h2><p className="mt-1 text-sm text-muted-foreground">Sudah berkonsultasi? Buka proposal dengan kode akses dari tim Nempo.</p></div>
          <Button asChild size="lg"><Link href="/tour-travel/klien">Masukkan kode akses<ArrowRight /></Link></Button>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-6 px-5 py-10 sm:px-8 sm:py-14 md:grid-cols-[1fr_1.3fr]">
        <div><p className="text-xs font-bold tracking-wide text-primary">TANYA JAWAB</p><h2 className="mt-3 text-3xl font-bold leading-tight">{content.faqTitle}</h2></div>
        <Accordion type="single" collapsible>{content.faqs.map((item, index) => <AccordionItem key={index} value={`faq-${index}`} className="border-border"><AccordionTrigger className="text-left text-base font-semibold">{item.question}</AccordionTrigger><AccordionContent className="text-sm leading-7 text-muted-foreground">{item.answer}</AccordionContent></AccordionItem>)}</Accordion>
      </section>
    </main>
  </Layout>;
}
