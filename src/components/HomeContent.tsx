"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, ShieldCheck, ShoppingBag, Store } from "lucide-react";
import ProductRail from "@/components/ProductRail";
import StoreCard, { type StoreCardData } from "@/components/StoreCard";
import { InstagramIcon } from "@/components/SocialIcons";
import { useLanguage } from "@/lib/i18n";
import type { ProductCardData } from "@/lib/types";

type Props = {
  latest: ProductCardData[];
  featured: ProductCardData[];
  categories: { id: number; name: string; count: number }[];
  brands: { id: number; name: string; count: number }[];
  stores: StoreCardData[];
  whatsappUrl: string;
  instagramUrl: string;
};

function categoryImageFor(name: string) {
  const value = name.toLocaleLowerCase();
  if (/sneaker|shoe|shoes|basket|chauss|footwear|حذاء|أحذية|سنيكرز/.test(value)) return "/images/sneakers-editorial.jpg";
  if (/bag|sac|sacs|backpack|حقيبة|حقائب/.test(value)) return "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&q=85";
  if (/accessor|montre|watch|cap|casquette|lunette|belt|ceinture|إكسسوار|اكسسوارات/.test(value)) return "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85";
  if (/men|homme|man|رجال/.test(value)) return "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85";
  if (/women|femme|woman|نساء/.test(value)) return "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85";
  return "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85";
}

export default function HomeContent({ latest, featured, categories, brands, stores, whatsappUrl, instagramUrl }: Props) {
  const { t } = useLanguage();
  return (
    <>
      <section className="relative overflow-hidden bg-[#123f8a] text-white">
        <div className="absolute inset-y-0 end-0 hidden w-[54%] lg:block">
          <Image src="/images/hero-editorial.jpg" alt="Sélection de vêtements seconde main" fill priority sizes="54vw" className="object-cover object-center" unoptimized />
          <div className="absolute inset-0 bg-gradient-to-r from-[#123f8a] via-[#123f8a]/45 to-transparent" />
        </div>
        <div className="container-wide relative grid min-h-[620px] items-center py-20 lg:grid-cols-[1fr_.8fr]">
          <div className="max-w-2xl">
            <p className="mb-7 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[.22em] text-white/75"><span className="h-px w-9 bg-white/70" /> {t("hero.kicker")}</p>
            <h1 className="display text-[clamp(3.1rem,7vw,6.4rem)] uppercase leading-[.98]">{t("hero.line1")}<br />{t("hero.line2")}<br /><span className="text-[#dce8ff]">{t("hero.line3")}</span></h1>
            <p className="mt-7 max-w-lg text-base leading-relaxed text-white/80">{t("hero.text")}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/boutique" className="btn btn-white">{t("hero.cta")} <ArrowRight size={15} /></Link>
              <Link href="/magasins" className="btn !border-white/50 !bg-transparent !text-white hover:!bg-white/10">{t("hero.cta2")}</Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/20 pt-5 text-[10px] font-semibold uppercase tracking-[.12em] text-white/65">
              <span>{categories.length} {t("catalog.category").toLowerCase()}</span><span>{brands.length} {t("catalog.brand").toLowerCase()}</span><span>{stores.length} {t("nav.stores").toLowerCase()}</span>
            </div>
          </div>
          <div className="relative hidden min-h-[390px] lg:block">
            <div className="absolute bottom-8 end-2 w-[210px] rounded-xl border border-white/20 bg-white p-3 shadow-2xl">
              <Image src="/logo-round.svg" alt="Atari Bal — Seconde main" width={190} height={190} className="w-full" />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[#e1e7f0] bg-white">
        <div className="container-wide flex flex-wrap items-center justify-center gap-x-10 gap-y-3 py-5 text-[10px] font-bold uppercase tracking-[.17em] text-[#52617a]">
          <span>100% originale</span><span className="text-[#123f8a]">•</span><span>Seconde main sélectionnée</span><span className="text-[#123f8a]">•</span><span>Mohammédia, Maroc</span><span className="text-[#123f8a]">•</span><span>Deux boutiques</span>
        </div>
      </section>

      <ProductRail title={t("home.new")} subtitle={t("home.newSub")} products={latest} />
      <ProductRail title={t("home.featured")} subtitle={t("home.featuredSub")} products={featured} />

      <section className="section-pad border-y border-[#e4eaf2] bg-white">
        <div className="container-wide">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
            <div><p className="eyebrow mb-3">{t("catalog.category")}</p><h2 className="display text-3xl text-[#17243a] sm:text-4xl">{t("home.categories")}</h2><div className="gold-line mt-5 w-16" /></div>
            <Link href="/boutique" className="text-[11px] font-bold uppercase tracking-[.1em] text-[#123f8a] hover:underline">{t("common.viewAll")} <ArrowRight className="inline" size={14} /></Link>
          </div>
          <p className="mb-8 max-w-lg text-sm leading-relaxed text-[#68758a]">{t("home.categoriesSub")}</p>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5">
            {categories.slice(0, 10).map((category) => (
              <Link key={category.id} href={`/boutique?category=${category.id}`} className="group relative aspect-[4/5] overflow-hidden rounded-lg bg-[#e9eef6]">
                <Image src={categoryImageFor(category.name)} alt={category.name} fill sizes="(max-width:768px) 50vw, 20vw" className="object-cover transition duration-500 group-hover:scale-105" unoptimized />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b1d3c]/85 via-[#0b1d3c]/5 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white"><p className="text-[9px] font-bold uppercase tracking-[.16em] text-white/75">{category.count} {t("catalog.results")}</p><h3 className="mt-1 text-sm font-bold">{category.name}</h3></div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-wide">
          <p className="eyebrow mb-3">{t("catalog.brand")}</p><h2 className="display text-3xl text-[#17243a] sm:text-4xl">{t("home.brands")}</h2><div className="gold-line mt-5 w-16" />
          <p className="mb-8 mt-5 max-w-lg text-sm text-[#68758a]">{t("home.brandsSub")}</p>
          <div className="flex flex-wrap gap-3">
            {brands.map((brand) => <Link key={brand.id} href={`/boutique?brand=${brand.id}`} className="group flex items-center gap-3 rounded-md border border-[#dce4ef] bg-white px-5 py-4 transition hover:border-[#123f8a] hover:bg-[#f4f7fc]">
              <span className="text-sm font-bold uppercase tracking-[.1em] text-[#263852] group-hover:text-[#123f8a]">{brand.name}</span><span className="text-[10px] text-[#8792a4]">{brand.count}</span>
            </Link>)}
          </div>
        </div>
      </section>

      <ProductRail title={t("home.latest")} subtitle={t("home.newSub")} products={[...latest].reverse()} />

      <section className="section-pad border-y border-[#e4eaf2] bg-[#edf2f9]">
        <div className="container-wide grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div><p className="eyebrow mb-4">{t("home.why")}</p><h2 className="display text-3xl text-[#17243a] sm:text-5xl">{t("home.whyTitle")}</h2><div className="gold-line mt-6 w-20" /><p className="mt-6 max-w-md text-sm leading-relaxed text-[#68758a]">{t("home.storesText")}</p><Link href="/a-propos" className="btn btn-gold mt-7">{t("nav.about")} <ArrowRight size={15} /></Link></div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[{icon:ShieldCheck,title:t("home.why1"),text:t("home.why1Text")},{icon:Store,title:t("home.why2"),text:t("home.why2Text")},{icon:ShoppingBag,title:t("home.why3"),text:t("home.why3Text")}].map((item,i)=><div key={i} className="rounded-lg border border-[#dce4ef] bg-white p-5"><item.icon size={25} strokeWidth={1.6} className="text-[#123f8a]" /><h3 className="mt-5 text-sm font-bold text-[#1b2c46]">{item.title}</h3><p className="mt-2 text-xs leading-relaxed text-[#718096]">{item.text}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-wide"><div className="mb-9 text-center"><p className="eyebrow mb-3">{t("home.storesKicker")}</p><h2 className="display mx-auto max-w-4xl text-3xl text-[#17243a] sm:text-5xl">{t("home.storesTitle")}</h2></div>
          <div className="grid gap-5 lg:grid-cols-2">{stores.map((store)=><StoreCard key={store.id} store={store} whatsappUrl={whatsappUrl} />)}</div>
        </div>
      </section>

      <section className="border-y border-[#e4eaf2] bg-white py-14">
        <div className="container-wide grid items-center gap-8 lg:grid-cols-[1fr_1fr]">
          <div className="relative min-h-[300px] overflow-hidden rounded-lg bg-[#dce5f2]">
            <Image src="/images/store-editorial.jpg" alt="Univers et sélection Atari Bal" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" unoptimized />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0d2f69]/70 to-transparent" />
            <div className="absolute bottom-5 start-5 text-white"><p className="text-[10px] font-bold uppercase tracking-[.2em]">@atari_bal</p><p className="mt-1 text-xl font-bold">Atari Bal</p></div>
          </div>
          <div className="py-4 lg:ps-8"><p className="eyebrow mb-4">{t("home.instaKicker")}</p><h2 className="display text-3xl text-[#17243a] sm:text-5xl">{t("home.instaTitle")}</h2><p className="mt-5 max-w-md text-sm leading-relaxed text-[#68758a]">{t("home.instaText")}</p><a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold mt-7"><InstagramIcon size={15} /> {t("home.instaButton")}</a><p className="mt-4 max-w-md text-[11px] leading-relaxed text-[#8994a5]">{t("home.instaNote")}</p></div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container-wide flex flex-col items-start justify-between gap-6 rounded-xl bg-[#123f8a] p-8 text-white sm:p-11 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4"><div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-white/10"><MessageCircle size={23} /></div><div><p className="mb-2 text-[10px] font-bold uppercase tracking-[.2em] text-white/65">{t("home.whatsappKicker")}</p><h2 className="display text-2xl sm:text-4xl">{t("home.whatsappTitle")}</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-white/75">{t("home.whatsappText")}</p></div></div>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn btn-white shrink-0">{t("home.whatsappButton")} <ArrowRight size={15} /></a>
        </div>
      </section>

      <section className="bg-[#eaf0f8] py-16">
        <div className="container-wide flex flex-col items-center text-center"><MapPin size={25} className="text-[#123f8a]" /><p className="eyebrow mt-4">{t("home.visit")}</p><h2 className="display mt-4 max-w-4xl text-3xl text-[#17243a] sm:text-5xl">{t("home.storesText")}</h2><div className="mt-7 flex flex-wrap justify-center gap-3"><Link href="/magasins" className="btn btn-gold">{t("hero.cta2")} <ArrowRight size={15} /></Link><Link href="/contact" className="btn btn-outline">{t("nav.contact")}</Link></div></div>
      </section>
    </>
  );
}
