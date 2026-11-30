"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { BRAND, RESEARCH_HUB } from "@/lib/brand";

const LINKS: { href: string; label: string; external?: boolean }[] = [
    { href: "/#about", label: "The Model" },
    { href: "/about", label: "About HEART" },
    { href: "/#founder", label: "Founder" },
    { href: "/#publications", label: "Publications" },
    { href: RESEARCH_HUB, label: "Research Hub", external: true },
    { href: "/#contact", label: "Contact" },
];

function ExternalIcon() {
    return (
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
            <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}

/** Public header for the homepage and About page. */
export default function SiteHeader() {
    const [open, setOpen] = useState(false);
    const pathname = usePathname();

    const linkClass = (href: string) =>
        `inline-flex items-center gap-1 transition-colors ${pathname === href ? "text-brand-700" : "hover:text-brand-700"}`;

    return (
        <header className="border-b border-slate-200 sticky top-0 z-30 bg-white/90 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
                <Link href="/" className="flex items-center gap-3 min-w-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={BRAND.emblem} alt={BRAND.fullName} className="h-11 w-11 rounded-xl shrink-0" />
                    <span className="leading-tight hidden sm:block">
                        <span className="block font-bold text-brand-800 text-sm md:text-base">{BRAND.name}</span>
                        <span className="block text-xs text-slate-500">{BRAND.shortTag}</span>
                    </span>
                </Link>

                <nav className="hidden xl:flex items-center gap-6 text-sm font-semibold text-slate-600">
                    {LINKS.map((l) =>
                        l.external ? (
                            <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className={linkClass(l.href)}>
                                {l.label} <ExternalIcon />
                            </a>
                        ) : (
                            <Link key={l.label} href={l.href} className={linkClass(l.href)}>
                                {l.label}
                            </Link>
                        )
                    )}
                </nav>

                <div className="flex items-center gap-2 shrink-0">
                    <Link href="/login" className="hidden sm:inline-flex px-3 py-2 text-sm font-semibold text-slate-600 hover:text-brand-700 transition-colors">
                        Member Sign In
                    </Link>
                    <Link href="/signup" className="px-4 py-2 text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 rounded-lg transition-colors">
                        Member Registration
                    </Link>
                    <button
                        type="button"
                        onClick={() => setOpen((o) => !o)}
                        aria-expanded={open}
                        aria-label="Menu"
                        className="xl:hidden ml-1 h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
                    >
                        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                            {open ? <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" /> : <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />}
                        </svg>
                    </button>
                </div>
            </div>

            {open && (
                <nav className="xl:hidden border-t border-slate-200 bg-white">
                    <div className="container mx-auto px-4 py-3 grid gap-1 text-sm font-semibold text-slate-700">
                        {LINKS.map((l) =>
                            l.external ? (
                                <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex items-center gap-1.5 rounded-lg px-3 py-2.5 hover:bg-brand-50">
                                    {l.label} <ExternalIcon />
                                </a>
                            ) : (
                                <Link key={l.label} href={l.href} onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 hover:bg-brand-50">
                                    {l.label}
                                </Link>
                            )
                        )}
                        <Link href="/login" onClick={() => setOpen(false)} className="sm:hidden rounded-lg px-3 py-2.5 hover:bg-brand-50">
                            Member Sign In
                        </Link>
                    </div>
                </nav>
            )}
        </header>
    );
}
