"use client";

import { Clock, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { DAYS, WHATSAPP_URL } from "@/lib/constants";
import { useLanguage } from "@/lib/i18n";

export type StoreCardData = { id:number; name:string; shortName:string; address:string; plusCode:string|null; phone:string|null; mapsUrl:string; hours:Record<string,string> };

export default function StoreCard({ store, whatsappUrl = WHATSAPP_URL, detailed = false }: { store:StoreCardData; whatsappUrl?:string; detailed?:boolean }) {
  const { t, lang } = useLanguage();
  return <article className="group relative overflow-hidden rounded-lg border border-[#dce4ef] bg-white p-7 shadow-[0_8px_24px_rgba(25,50,85,.04)] transition hover:border-[#a9bddc] sm:p-9">
    <div className="absolute -end-8 -top-8 text-[110px] font-black leading-none text-[#123f8a]/[.035]">0{store.id}</div>
    <p className="eyebrow mb-3">{lang === "ar" ? "محمدية" : "Mohammédia · Maroc"}</p>
    <h3 className="display text-2xl text-[#17243a] uppercase sm:text-3xl">{store.shortName}</h3><p className="mt-2 text-sm font-semibold text-[#123f8a]">{store.name}</p>
    <div className="gold-line my-6 w-12" />
    <div className="space-y-4 text-sm text-[#65738a]">
      <p className="flex gap-3 leading-relaxed"><MapPin size={16} className="mt-0.5 shrink-0 text-[#123f8a]" /><span>{store.address}</span></p>
      {store.plusCode && <p className="ps-7 text-xs text-[#8792a4]">Plus Code : {store.plusCode}</p>}
      {store.phone && <p className="flex items-center gap-3"><Phone size={16} className="text-[#123f8a]" /><a href={`tel:${store.phone.replace(/\s/g,"")}`} className="hover:text-[#123f8a]" dir="ltr">{store.phone}</a></p>}
    </div>
    <div className="mt-7 border-t border-[#e8edf4] pt-6">
      <p className="mb-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.12em] text-[#40516d]"><Clock size={14} className="text-[#123f8a]" /> {t("stores.hours")}</p>
      <div className={`grid gap-x-6 gap-y-2 text-xs ${detailed ? "sm:grid-cols-2" : ""}`}>{DAYS.map((day)=><div key={day.key} className="flex justify-between gap-4 border-b border-[#f0f2f6] pb-1.5"><span className="text-[#8792a4]">{lang === "ar" ? day.ar : day.fr}</span><span className="font-medium text-[#43536d]" dir="ltr">{store.hours?.[day.key] || "—"}</span></div>)}</div>
    </div>
    <div className="mt-7 flex flex-wrap gap-2"><a href={store.mapsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold !min-h-10 !px-4 !text-[10px]"><Navigation size={14} /> {t("stores.directions")}</a><a href={`tel:${(store.phone||"").replace(/\s/g,"")}`} className="btn btn-outline !min-h-10 !px-4 !text-[10px]"><Phone size={14} /> {t("stores.call")}</a><a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline !min-h-10 !px-4 !text-[10px]"><MessageCircle size={14} /> WhatsApp</a></div>
  </article>;
}
