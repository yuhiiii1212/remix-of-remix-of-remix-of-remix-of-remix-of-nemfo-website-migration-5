import { ArrowRight, ChevronRight, Clock } from "lucide-react";
import { Link } from "@/lib/wouter";
import { jeepGarut, jeepSellPrice, jeepTripSlug, formatRupiah } from "@/data/jeep-garut";
import sunrise from "@/assets/home-thumbs/jeep-sunrise-guntur.webp";
import lava from "@/assets/home-thumbs/jeep-guntur-lava.webp";
import pines from "@/assets/home-thumbs/jeep-hutan-pinus.webp";
import curug from "@/assets/home-thumbs/jeep-curug.webp";
import situ from "@/assets/home-thumbs/jeep-situ.webp";
import cikuray from "@/assets/home-thumbs/jeep-cikuray.webp";

const FOTO = [sunrise, lava, pines, curug, situ, cikuray];

/**
 * Cuplikan Wisata Jeep di beranda: deretan kartu rute yang bisa digeser.
 * Tiap kartu membuka Tour and Travel dengan rute itu sudah terpilih di formulir booking.
 */
export function JeepHomeShowcase() {
  return (
    <div className="rounded-2xl border border-slate-200/80 bg-white p-3.5 shadow-[0_4px_16px_rgba(8,47,74,0.05)] lg:p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="text-[16px] font-black leading-tight text-[#082f4a] lg:text-[22px]">Wisata Jeep Garut</h2>
          <p className="mt-0.5 truncate text-[11px] font-medium text-slate-500 lg:text-[12.5px]">
            Offroad seru, {jeepGarut.minimum}.
          </p>
        </div>
        <Link href="/tour-travel" className="flex shrink-0 items-center gap-0.5 text-[11px] font-bold text-[#075b8d] hover:text-[#082f4a] lg:text-[12.5px]">
          Semua <ChevronRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="-mx-3.5 mt-3 flex gap-2.5 overflow-x-auto px-3.5 pb-1 scrollbar-hide lg:mx-0 lg:grid lg:grid-cols-6 lg:gap-3 lg:overflow-visible lg:px-0">
        {jeepGarut.trips.map((trip, i) => (
          <Link
            key={trip.name}
            href={`/tour-travel?rute=${jeepTripSlug(trip.name)}`}
            aria-label={`Booking ${trip.name}, ${formatRupiah(jeepSellPrice(trip.vendor))} per orang`}
            className="group flex w-[150px] shrink-0 flex-col overflow-hidden rounded-xl border border-slate-200/70 bg-slate-50 transition-transform hover:-translate-y-0.5 lg:w-auto"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <img
                src={FOTO[i]}
                alt={`Ilustrasi ${trip.name.toLowerCase()}`}
                width={400}
                height={300}
                loading="lazy"
                decoding="async"
                className="h-full w-full bg-slate-200 object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute left-1.5 top-1.5 inline-flex items-center gap-1 rounded-full bg-[#082f4a]/85 px-1.5 py-[2px] text-[8.5px] font-bold text-white shadow-sm lg:text-[9.5px]">
                <Clock className="h-2.5 w-2.5" />
                {trip.hours} jam
              </span>
              {trip.recommended && (
                <span className="absolute right-1.5 top-1.5 rounded-full bg-amber-400 px-1.5 py-[2px] text-[8.5px] font-black text-[#082f4a] shadow-sm lg:text-[9.5px]">
                  Rekomendasi
                </span>
              )}
            </div>
            <div className="flex flex-1 flex-col px-2 py-2 lg:px-2.5">
              <h3 className="line-clamp-2 min-h-[2.4em] text-[11.5px] font-extrabold leading-[1.2] text-[#082f4a] lg:text-[12.5px]">{trip.name}</h3>
              <p className="mt-1 text-[12.5px] font-black text-[#075b8d] lg:text-[14px]">
                {formatRupiah(jeepSellPrice(trip.vendor))}
                <span className="text-[9px] font-medium text-slate-500 lg:text-[10px]">/orang</span>
              </p>
              <span className="mt-2 inline-flex items-center justify-center gap-1 rounded-full bg-[#075b8d] px-2 py-1.5 text-[10px] font-bold text-white transition-colors group-hover:bg-[#082f4a] lg:text-[11px]">
                Booking <ArrowRight className="h-3 w-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
      <p className="mt-2 text-[9.5px] text-slate-400 lg:text-[10.5px]">Foto ilustrasi. Booking dikonfirmasi lewat WhatsApp NEMPO.</p>
    </div>
  );
}
