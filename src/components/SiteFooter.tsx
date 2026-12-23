"use client";

import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { InstagramIcon } from "@/components/SocialIcons";
import { LanguageSwitcher, useLanguage } from "@/lib/i18n";
import { INSTAGRAM_URL, PHONE, PHONE_HREF } from "@/lib/constants";

type Props = { whatsappUrl: string; phone: string; email: string; storeAddresses: string[] };

export default function SiteFooter({ whatsappUrl, phone, email, storeAddresses }: Props) {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-[#dce4ef] bg-white">
      <div className="container-wide grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr]">
        <div>
          <BrandLogo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#69768b]">{t("footer.tagline")}</p>
          <div className="mt-5 flex gap-2">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full border border-[#dce4ef] text-[#123f8a] transition hover:bg-[#edf2fa]"><InstagramIcon size={15} /></a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="grid h-9 w-9 place-items-center rounded-full border border-[#dce4ef] text-[#123f8a] transition hover:bg-[#edf2fa]"><MessageCircle size={15} /></a>
          </div>
        </div>
        <div><h3 className="eyebrow mb-5">{t("footer.shop")}</h3><ul className="space-y-3 text-sm text-[#69768b]">
          <li><Link className="transition hover:text-[#123f8a]" href="/boutique">{t("nav.shop")}</Link></li>
          <li><Link className="transition hover:text-[#123f8a]" href="/a-propos">{t("nav.about")}</Link></li>
          <li><Link className="transition hover:text-[#123f8a]" href="/magasins">{t("nav.stores")}</Link></li>
          <li><Link className="transition hover:text-[#123f8a]" href="/contact">{t("nav.contact")}</Link></li>
        </ul></div>
        <div><h3 className="eyebrow mb-5">{t("footer.help")}</h3><ul className="space-y-3 text-sm text-[#69768b]">
          <li><Link className="transition hover:text-[#123f8a]" href="/faq">FAQ</Link></li>
          <li><Link className="transition hover:text-[#123f8a]" href="/informations">{t("legal.info")}</Link></li>
          <li><Link className="transition hover:text-[#123f8a]" href="/confidentialite">{t("legal.privacy")}</Link></li>
          <li><Link className="transition hover:text-[#123f8a]" href="/conditions">{t("legal.terms")}</Link></li>
          <li><Link className="transition hover:text-[#123f8a]" href="/admin">{t("nav.admin")}</Link></li>
        </ul></div>
        <div><h3 className="eyebrow mb-5">{t("nav.stores")}</h3><div className="space-y-4 text-sm text-[#69768b]">
          {storeAddresses.map((address, i) => <p key={i} className="flex gap-2 leading-relaxed"><MapPin size={14} className="mt-0.5 shrink-0 text-[#123f8a]" /> {address}</p>)}
          <a href={PHONE_HREF} className="flex items-center gap-2 transition hover:text-[#123f8a]"><Phone size={14} className="text-[#123f8a]" /> {phone || PHONE}</a>
          {email && <a href={`mailto:${email}`} className="flex items-center gap-2 transition hover:text-[#123f8a]"><Mail size={14} className="text-[#123f8a]" /> {email}</a>}
        </div></div>
      </div>
      <div className="border-t border-[#e8edf4] bg-[#f7f9fc]"><div className="container-wide flex flex-col gap-3 py-5 text-[11px] text-[#8792a4] sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Atari Bal. {t("footer.rights")}</p>
        <div className="flex items-center gap-4"><span>{t("footer.physical")}</span><LanguageSwitcher compact /></div>
      </div></div>
    </footer>
  );
}
