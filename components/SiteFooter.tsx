import Link from "next/link";
import { BRAND, CONTACT, DISCLAIMER, ECOSYSTEM_NOTE, FOUNDER, LEGAL, RESEARCH_HUB } from "@/lib/brand";

function LinkedInIcon({ className = "h-4 w-4" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
            <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
        </svg>
    );
}

export { LinkedInIcon };

/** Copyright + IP registration line, used on every page. */
export function LegalNotice({ dark = false }: { dark?: boolean }) {
    return (
        <div className={`text-center leading-relaxed ${dark ? "text-brand-100/85" : "text-slate-600"}`}>
            <p className="text-[14px]">&copy; {LEGAL.copyright}</p>
            <p className={`mt-2 py-1.5 text-[16px] font-bold tracking-wide ${dark ? "text-white" : "text-slate-800"}`}>
                Official IP Registration Number: {LEGAL.ipRegistrationNumber}
            </p>
            <nav
                aria-label="Legal"
                className={`mt-3 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[14px] font-semibold ${
                    dark ? "text-sky-200" : "text-brand-700"
                }`}
            >
                <Link href="/privacy" className="underline-offset-4 hover:underline">Privacy Policy</Link>
                <span aria-hidden className={dark ? "text-white/30" : "text-slate-300"}>|</span>
                <Link href="/terms" className="underline-offset-4 hover:underline">Terms of Use</Link>
            </nav>
        </div>
    );
}

/** Global informational / no-advice disclaimer, shown on every page. */
export function Disclaimer({ dark = false, className = "" }: { dark?: boolean; className?: string }) {
    return (
        <p className={`text-[13px] leading-relaxed ${dark ? "text-slate-300/90" : "text-slate-500"} ${className}`}>
            {DISCLAIMER}
        </p>
    );
}

/** Full footer for the public pages (homepage, About). */
export default function SiteFooter() {
    return (
        <footer id="contact-footer" className="bg-brand-900 text-white">
            <div className="container mx-auto px-4 py-14">
                <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr] items-start">
                    <div>
                        <div className="flex items-center gap-4">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={BRAND.emblem} alt={BRAND.fullName} className="h-16 w-16 rounded-2xl ring-1 ring-white/20" />
                            <div>
                                <p className="font-bold text-lg leading-tight">{BRAND.name}</p>
                                <p className="text-sm text-brand-200">{BRAND.shortTag}</p>
                            </div>
                        </div>
                        <p className="mt-6 text-xl font-semibold italic text-white/95">&ldquo;{BRAND.motto}&rdquo;</p>
                    </div>

                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-200">Explore</p>
                        <nav className="mt-4 flex flex-col gap-2 text-sm text-white/85">
                            <Link href="/#about" className="hover:text-white">The Model</Link>
                            <Link href="/about" className="hover:text-white">About HEART</Link>
                            <Link href="/#founder" className="hover:text-white">Founder &amp; Chief Economist</Link>
                            <Link href="/#publications" className="hover:text-white">Research &amp; Publications</Link>
                            <a href={RESEARCH_HUB} target="_blank" rel="noopener noreferrer" className="hover:text-white">
                                Research Hub &#8599;
                            </a>
                            <Link href="/#membership" className="hover:text-white">Member Registration</Link>
                            <Link href="/login" className="hover:text-white">Member Sign In</Link>
                        </nav>
                    </div>

                    <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-200">Contact</p>
                        <div className="mt-4 space-y-3 text-sm text-white/85">
                            <p>
                                <span className="block text-white font-semibold">Institutional inquiries</span>
                                <a href={FOUNDER.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-white">
                                    <LinkedInIcon /> LinkedIn Direct Message
                                </a>
                            </p>
                            <p>
                                <span className="block text-white font-semibold">General inquiries</span>
                                <a href={`mailto:${CONTACT.generalEmail}`} className="hover:text-white">{CONTACT.generalEmail}</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Ecosystem note + disclaimer, directly above the bottom bar */}
            <div className="border-t border-white/10">
                <div className="container mx-auto px-4 py-8 max-w-5xl space-y-5">
                    <p className="text-sm leading-relaxed text-white/90 text-center">
                        <span className="font-semibold text-sky-300">{ECOSYSTEM_NOTE.slice(0, ECOSYSTEM_NOTE.indexOf(":") + 1)}</span>
                        {ECOSYSTEM_NOTE.slice(ECOSYSTEM_NOTE.indexOf(":") + 1)}
                    </p>
                    <Disclaimer dark className="text-center" />
                </div>
            </div>

            {/* Bottom bar */}
            <div className="border-t border-white/10 bg-[#071833]">
                <div className="container mx-auto px-4 py-7">
                    <LegalNotice dark />
                </div>
            </div>
        </footer>
    );
}

/** Slim footer for signed-in app pages. */
export function AppFooter() {
    return (
        <footer className="border-t border-slate-200 bg-white/70 mt-10">
            <div className="container mx-auto px-4 py-6 space-y-4 max-w-5xl">
                <p className="text-center text-sm italic text-slate-600">&ldquo;{BRAND.motto}&rdquo;</p>
                <Disclaimer className="text-center" />
                <LegalNotice />
            </div>
        </footer>
    );
}
