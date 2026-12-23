"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Boxes, CircleHelp, LayoutDashboard, LogOut, Menu, Settings, Tags, X, ExternalLink, House, Plus } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";

const nav = [
  { href: "/admin", label: "Vue d'ensemble", icon: LayoutDashboard },
  { href: "/admin/products", label: "Articles", icon: Boxes },
  { href: "/admin/categories", label: "Catégories", icon: Tags },
  { href: "/admin/brands", label: "Marques", icon: Tags },
  { href: "/admin/settings", label: "Paramètres", icon: Settings },
  { href: "/admin/guide", label: "Guide d'utilisation", icon: CircleHelp },
];

export default function AdminShell({ email, children }: { email: string; children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  }

  return (
    <div className="admin-shell min-h-screen bg-[#f5f7fb] text-[#17243a]">
      <aside className={`fixed inset-y-0 start-0 z-50 flex w-[264px] flex-col border-e border-[#e1e7f0] bg-white shadow-[8px_0_30px_rgba(20,45,85,.035)] transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex h-[82px] items-center justify-between border-b border-[#e8edf4] px-6">
          <BrandLogo href="/admin" />
          <button onClick={() => setOpen(false)} className="grid h-9 w-9 place-items-center rounded-md text-[#718096] hover:bg-[#f0f4fa] lg:hidden" aria-label="Fermer"><X size={18} /></button>
        </div>
        <div className="px-6 pb-2 pt-7"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#98a3b3]">Espace de gestion</p></div>
        <nav className="flex-1 space-y-1 px-3 py-2">
          {nav.map((item) => {
            const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded-md px-4 py-3 text-[12px] font-semibold transition ${active ? "bg-[#edf3fc] text-[#123f8a] shadow-[inset_3px_0_0_#123f8a]" : "text-[#64738a] hover:bg-[#f5f7fb] hover:text-[#123f8a]"}`}>
                <item.icon size={17} strokeWidth={1.8} /> {item.label}
              </Link>
            );
          })}
          <div className="my-5 h-px bg-[#edf0f5]" />
          <Link href="/" target="_blank" className="flex items-center gap-3 rounded-md px-4 py-3 text-xs font-medium text-[#77849a] hover:bg-[#f5f7fb] hover:text-[#123f8a]"><ExternalLink size={16} /> Voir le site</Link>
          <Link href="/magasins" target="_blank" className="flex items-center gap-3 rounded-md px-4 py-3 text-xs font-medium text-[#77849a] hover:bg-[#f5f7fb] hover:text-[#123f8a]"><House size={16} /> Nos magasins</Link>
        </nav>
        <div className="border-t border-[#e8edf4] p-5">
          <p className="mb-1 text-[9px] font-bold uppercase tracking-[.15em] text-[#9aa5b5]">Connecté en tant que</p>
          <p className="truncate text-xs font-semibold text-[#33445e]">{email}</p>
          <button onClick={logout} className="mt-4 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[.1em] text-[#b34b58] hover:text-[#8d2635]"><LogOut size={14} /> Déconnexion</button>
        </div>
      </aside>
      {open && <button className="fixed inset-0 z-40 bg-[#14233d]/35 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} aria-label="Fermer le menu" />}
      <div className="lg:ps-[264px]">
        <header className="sticky top-0 z-30 flex h-[82px] items-center justify-between border-b border-[#e5eaf1] bg-white/95 px-5 backdrop-blur sm:px-9">
          <div className="flex items-center gap-4">
            <button onClick={() => setOpen(true)} className="grid h-9 w-9 place-items-center rounded-md border border-[#e1e7f0] text-[#385273] lg:hidden" aria-label="Ouvrir le menu"><Menu size={19} /></button>
            <div><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#123f8a]">Administration</p><p className="mt-1 text-sm font-semibold text-[#253650]">Atari Bal <span className="font-normal text-[#9aa5b5]">/ Gestion de la boutique</span></p></div>
          </div>
          <Link href="/admin/products/new" className="btn btn-gold !min-h-10 !px-4 !text-[10px]"><Plus size={14} /> Ajouter un article</Link>
        </header>
        <main className="min-h-[calc(100vh-82px)] p-5 sm:p-8 lg:p-9">{children}</main>
      </div>
    </div>
  );
}
