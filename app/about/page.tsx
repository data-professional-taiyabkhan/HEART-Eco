import type { Metadata } from "next";
import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { BRAND, IP_NOTICE } from "@/lib/brand";

// Copy below is verbatim from the founder's specification (email of 26 Nov 2026, item 3.2).

export const metadata: Metadata = {
    title: "About HEART — HEART Score Economic Model (HEART, HEART-AI)",
    description:
        "HEART is an independent economic intelligence and strategic valuation initiative founded by Khurshid Imtiaz Ul Haque.",
};

const SLOGAN = "Humans Lead with Dignity; Systems Power the Decisions.";

const STANDARDS = [
    { title: "Auditable", text: "Structured, repeatable rules and documented sources." },
    { title: "Defensible", text: "Clear analytical logic and comparative evidence." },
    { title: "Investible", text: "Built for portfolio construction, risk management, and policy strategy." },
];

const FRAMEWORKS = [
    {
        n: "1",
        title: "Sovereign Ranking System",
        text: "The HEART sovereign ranking system evaluates national economies across five pillars—Housing–Health, Energy–Education, Affordability, Rate, and Trade—covering global rankings, deep-dive country reports, and scenario outlooks.",
    },
    {
        n: "2",
        title: "Equity Valuation Overlay",
        text: "The HEART equity valuation overlay examines five analytical layers—US macro conditions, US–China geoeconomic exposure, sector alignment, industry dynamics, and company performance—to connect sovereign intelligence with investment insight.",
    },
];

const BELIEFS = [
    "Economic systems serve people.",
    "Resilience goes beyond headline growth.",
    "Investment decisions must account for geostrategic reality.",
];

function Eyebrow({ children }: { children: React.ReactNode }) {
    return <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600 mb-3">{children}</p>;
}

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-white text-slate-900">
            <SiteHeader />

            {/* Core Positioning & Purpose */}
            <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
                <div aria-hidden className="absolute -top-24 -left-20 h-80 w-80 rounded-full bg-brand-400/30 blur-3xl" />
                <div aria-hidden className="absolute -bottom-28 -right-16 h-96 w-96 rounded-full bg-sky-300/20 blur-3xl" />
                <div className="relative container mx-auto px-4 py-20 md:py-24">
                    <div className="max-w-3xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300 mb-4">About HEART</p>
                        <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">Core Positioning &amp; Purpose</h1>
                        <p className="mt-6 text-lg md:text-xl leading-relaxed text-brand-50/90">
                            HEART is an independent economic intelligence and strategic valuation initiative founded by Khurshid
                            Imtiaz Ul Haque, uniting sovereign resilience, household affordability, geoeconomic exposure, and
                            strategic valuation under the motto:
                        </p>
                        <p className="mt-6 text-2xl md:text-3xl font-semibold italic text-white">&lsquo;{SLOGAN}&rsquo;</p>
                    </div>
                </div>
            </section>

            {/* Institutional Standards */}
            <section className="container mx-auto px-4 py-16 md:py-20">
                <div className="max-w-3xl">
                    <Eyebrow>Institutional Standards</Eyebrow>
                    <h2 className="text-2xl md:text-3xl font-bold text-brand-900">
                        Our work is designed to meet institutional-grade standards across three dimensions:
                    </h2>
                </div>
                <div className="mt-10 grid gap-4 md:grid-cols-3">
                    {STANDARDS.map((s, i) => (
                        <div key={s.title} className="rounded-2xl border border-slate-200 bg-white p-7 hover:border-brand-200 hover:shadow-md transition">
                            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-brand-600 text-white font-bold">
                                {i + 1}
                            </span>
                            <h3 className="mt-4 text-lg font-bold text-slate-900">{s.title}</h3>
                            <p className="mt-2 text-slate-600">{s.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Two Frameworks Overview */}
            <section className="bg-slate-50 border-y border-slate-200">
                <div className="container mx-auto px-4 py-16 md:py-20">
                    <Eyebrow>Two Frameworks Overview</Eyebrow>
                    <div className="mt-6 grid gap-6 md:grid-cols-2">
                        {FRAMEWORKS.map((f) => (
                            <div key={f.title} className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm">
                                <span className="text-xs font-semibold uppercase tracking-wide text-brand-700">Framework {f.n}</span>
                                <h3 className="mt-2 text-xl font-bold text-brand-900">{f.title}</h3>
                                <p className="mt-3 text-slate-600 leading-relaxed">{f.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Role of HEART-AI & Independence */}
            <section className="container mx-auto px-4 py-16 md:py-20">
                <div className="grid lg:grid-cols-[1fr_1.4fr] gap-10 items-start">
                    <div>
                        <Eyebrow>Role of HEART-AI &amp; Independence</Eyebrow>
                        <h2 className="text-2xl md:text-3xl font-bold text-brand-900">An independent complement</h2>
                    </div>
                    <p className="text-lg leading-relaxed text-slate-600">
                        HEART-AI supports data consistency and cross-sector interpretation to complement—not replace—quantitative
                        modeling and economic judgment. HEART is positioned as an independent complement to rating agencies and
                        multilateral institutions, offering a distinct framework for resilience and affordability.
                    </p>
                </div>
            </section>

            {/* Founder Bio & Vision */}
            <section className="bg-slate-50 border-y border-slate-200">
                <div className="container mx-auto px-4 py-16 md:py-20">
                    <div className="grid lg:grid-cols-2 gap-12 items-start">
                        <div>
                            <Eyebrow>Founder Bio &amp; Vision</Eyebrow>
                            <p className="text-lg leading-relaxed text-slate-700">
                                Khurshid Imtiaz Ul Haque—Founder, Owner, and Author—developed HEART as an independent intellectual
                                property initiative drawing on 27 years of experience in corporate and investment banking (including
                                nearly a decade at Emirates NBD) and over three years teaching in Canadian colleges.
                            </p>
                            <Link href="/#founder" className="mt-6 inline-block text-brand-700 font-semibold hover:underline">
                                Meet the Founder &rarr;
                            </Link>
                        </div>
                        <div className="rounded-3xl bg-white border border-slate-200 p-8 shadow-sm">
                            <p className="font-semibold text-slate-900">HEART is built on three core beliefs:</p>
                            <ul className="mt-5 space-y-4">
                                {BELIEFS.map((b, i) => (
                                    <li key={b} className="flex gap-4 items-start">
                                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 font-bold text-sm border border-brand-100">
                                            {i + 1}
                                        </span>
                                        <span className="pt-1 text-slate-700">{b}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Slogan */}
            <section className="relative overflow-hidden bg-gradient-to-r from-brand-800 via-brand-700 to-brand-600 text-white">
                <div className="container mx-auto px-4 py-16 md:py-20 text-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={BRAND.emblem} alt="" className="mx-auto h-16 w-16 rounded-2xl ring-1 ring-white/30 shadow-lg" />
                    <p className="mt-6 text-2xl md:text-4xl font-bold italic leading-snug">&ldquo;{SLOGAN}&rdquo;</p>
                </div>
            </section>

            {/* IP, Open-Source & Commercial Licensing Notice */}
            <section id="ip-notice" className="container mx-auto px-4 py-14 scroll-mt-20">
                <div className="max-w-4xl mx-auto rounded-2xl border border-brand-100 bg-brand-50/60 p-6 md:p-8">
                    <div className="flex gap-4 items-start">
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white border border-brand-100 text-brand-700">
                            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                                <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" strokeLinejoin="round" />
                            </svg>
                        </span>
                        <p className="text-sm leading-relaxed text-slate-700">{IP_NOTICE}</p>
                    </div>
                </div>
            </section>

            <SiteFooter />
        </div>
    );
}
