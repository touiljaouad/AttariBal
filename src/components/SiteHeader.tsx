"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { InstagramIcon } from "@/components/SocialIcons";
import { LanguageSwitcher, useLanguage } from "@/lib/i18n";
import { INSTAGRAM_URL, PHONE, PHONE_HREF, WHATSAPP_URL } from "@/lib/constants";

export default function SiteHeader({ whatsappUrl = WHATSAPP_URL }: { whatsappUrl?: string }) {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const links = [
    { href: "/", label: t("nav.home") },
    { href: "/boutique", label: t("nav.shop") },
    { href: "/a-propos", label: t("nav.about") },
    { href: "/magasins", label: t("nav.stores") },
    { href: "/contact", label: t("nav.contact") },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-[#dfe6f0] bg-white/95 shadow-[0_3px_18px_rgba(20,45,85,.045)] backdrop-blur-xl">
      <div className="bg-[#123f8a] text-white">
        <div className="container-wide flex h-8 items-center justify-between text-[10px] font-semibold tracking-[.08em]">
          <span className="flex items-center gap-2"><MapPin size={11} /> MOHAMMÉDIA · MAROC <span className="hidden text-white/55 sm:inline">|</span><span className="hidden sm:inline">SECONDE MAIN · 100% ORIGINALE</span></span>
          <div className="flex items-center gap-4">
            <a href={PHONE_HREF} className="hidden items-center gap-1.5 text-white/85 transition hover:text-white sm:flex"><Phone size={11} /> {PHONE}</a>
            <Link href="/faq" className="text-white/85 transition hover:text-white">{t("nav.faq")}</Link>
            <Link href="/admin" className="text-white/85 transition hover:text-white">{t("nav.admin")}</Link>
          </div>
        </div>
      </div>
      <div className="container-wide flex min-h-[76px] items-center justify-between gap-4">
        <BrandLogo />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigation principale">
          {links.map((link) => {
            const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return <Link key={link.href} href={link.href} className={`relative py-3 text-[11px] font-bold uppercase tracking-[.1em] transition ${active ? "text-[#123f8a]" : "text-[#536176] hover:text-[#123f8a]"}`}>
              {link.label}
              {active && <span className="absolute inset-x-0 bottom-1 h-[2px] rounded-full bg-[#123f8a]" />}
            </Link>;
          })}
        </nav>
        <div className="flex items-center gap-2.5">
          <div className="hidden sm:block"><LanguageSwitcher /></div>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="hidden h-9 w-9 place-items-center rounded-full border border-[#dce4ef] text-[#123f8a] transition hover:border-[#123f8a] hover:bg-[#edf2fa] sm:grid"><InstagramIcon size={15} /></a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold !min-h-10 !rounded-md !px-3 !text-[10px]"><MessageCircle size={14} /><span className="hidden xl:inline">WhatsApp</span></a>
          <button type="button" onClick={() => setOpen((v) => !v)} aria-label={t("nav.menu")} aria-expanded={open} className="grid h-10 w-10 place-items-center rounded-md border border-[#dce4ef] text-[#123f8a] lg:hidden">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      {open && <div className="border-t border-[#e4eaf2] bg-white lg:hidden">
        <nav className="container-wide flex flex-col py-3">
          {[...links, { href: "/faq", label: t("nav.faq") }, { href: "/admin", label: t("nav.admin") }].map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="border-b border-[#edf0f5] py-3 text-sm font-semibold text-[#31425c]">{link.label}</Link>)}
          <div className="mt-4 flex items-center justify-between"><LanguageSwitcher /><span className="flex items-center gap-1.5 text-[11px] text-[#6b7890]"><MapPin size={13} /> Mohammédia</span></div>
        </nav>
      </div>}
    </header>
  );
}
