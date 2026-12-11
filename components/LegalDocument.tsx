import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import type { LegalDoc } from "@/lib/legal";

/** Shared layout for /privacy and /terms: navy hero, readable single column, site footer. */
export default function LegalDocument({ doc, eyebrow }: { doc: LegalDoc; eyebrow: string }) {
    return (
        <div className="min-h-screen bg-white text-slate-900">
            <SiteHeader />

            <section className="relative overflow-hidden bg-gradient-to-br from-brand-900 via-brand-800 to-brand-700 text-white">
                <div aria-hidden className="absolute -top-24 -left-20 h-72 w-72 rounded-full bg-brand-400/30 blur-3xl" />
                <div className="relative container mx-auto px-4 py-14 md:py-16">
                    <div className="max-w-3xl">
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky-300 mb-3">{eyebrow}</p>
                        <h1 className="text-2xl md:text-4xl font-black tracking-tight leading-tight">{doc.title}</h1>
                        <p className="mt-4 text-brand-50/85">{doc.effective}</p>
                    </div>
                </div>
            </section>

            <article className="container mx-auto px-4 py-12 md:py-16">
                <div className="max-w-3xl space-y-10">
                    {doc.sections.map((s) => (
                        <section key={s.heading}>
                            <h2 className="text-xl md:text-2xl font-bold text-brand-900">{s.heading}</h2>
                            <div className="mt-3 space-y-3 text-[16px] leading-relaxed text-slate-700">
                                {s.blocks.map((b, i) =>
                                    "p" in b ? (
                                        <p key={i}>{b.p}</p>
                                    ) : (
                                        <ul key={i} className="list-disc pl-6 space-y-1.5 marker:text-brand-500">
                                            {b.ul.map((li) => (
                                                <li key={li}>{li}</li>
                                            ))}
                                        </ul>
                                    )
                                )}
                            </div>
                        </section>
                    ))}

                    <div className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5 text-sm text-slate-600 flex flex-wrap gap-x-6 gap-y-2">
                        <Link href="/privacy" className="font-semibold text-brand-700 hover:underline">Privacy Policy</Link>
                        <Link href="/terms" className="font-semibold text-brand-700 hover:underline">Terms of Use</Link>
                        <Link href="/about#ip-notice" className="font-semibold text-brand-700 hover:underline">IP &amp; Usage Notice</Link>
                    </div>
                </div>
            </article>

            <SiteFooter />
        </div>
    );
}
