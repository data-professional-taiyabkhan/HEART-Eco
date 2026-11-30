"use client";

import { useCallback, useEffect, useState } from "react";

type Props = {
    src: string;
    alt: string;
    className?: string;
    caption?: string;
};

/** Image that opens full size in a lightbox on click. Esc or click outside closes it. */
export default function ZoomImage({ src, alt, className = "", caption = "Click to view full size" }: Props) {
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);

    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
        const prev = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => {
            document.body.style.overflow = prev;
            window.removeEventListener("keydown", onKey);
        };
    }, [open, close]);

    return (
        <>
            <button
                type="button"
                onClick={() => setOpen(true)}
                className="group block w-full text-left cursor-zoom-in focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-300 rounded-2xl"
                aria-label={`${alt} — view full size`}
            >
                <span className="relative block overflow-hidden rounded-2xl ring-1 ring-brand-900/10 shadow-xl shadow-brand-900/15">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={src}
                        alt={alt}
                        loading="lazy"
                        className={`block w-full h-auto transition duration-500 group-hover:scale-[1.01] ${className}`}
                    />
                    <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-brand-900/80 px-3 py-1.5 text-xs font-semibold text-white opacity-90 backdrop-blur transition group-hover:opacity-100">
                        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden>
                            <circle cx="11" cy="11" r="7" />
                            <path d="M21 21l-4.3-4.3M11 8v6M8 11h6" strokeLinecap="round" />
                        </svg>
                        Zoom
                    </span>
                </span>
                {caption && <span className="mt-3 block text-center text-xs text-slate-500">{caption}</span>}
            </button>

            {open && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label={alt}
                    onClick={close}
                    className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-900/90 p-4 sm:p-8 backdrop-blur-sm animate-fadeIn cursor-zoom-out"
                >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={src}
                        alt={alt}
                        onClick={(e) => e.stopPropagation()}
                        className="max-h-full max-w-full rounded-xl shadow-2xl cursor-default"
                    />
                    <button
                        type="button"
                        onClick={close}
                        aria-label="Close"
                        className="absolute top-4 right-4 h-11 w-11 rounded-full bg-white/10 hover:bg-white/20 text-white text-2xl leading-none flex items-center justify-center"
                    >
                        &times;
                    </button>
                </div>
            )}
        </>
    );
}
