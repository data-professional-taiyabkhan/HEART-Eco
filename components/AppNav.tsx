"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

// coreOnly links are also blocked server-side for members (middleware + lib/access).
const NAV_LINKS = [
    { href: "/dashboard", label: "Dashboard", coreOnly: false },
    { href: "/compare", label: "Compare", coreOnly: true },
    { href: "/calculator", label: "Calculator", coreOnly: true },
    { href: "/doctrine", label: "Doctrine", coreOnly: false },
    { href: "/assistant", label: "Assistant", coreOnly: false },
];

export default function AppNav() {
    const pathname = usePathname();
    const [email, setEmail] = useState<string | null>(null);
    const [firstName, setFirstName] = useState<string | null>(null);
    const [isCore, setIsCore] = useState(false);

    useEffect(() => {
        const supabase = createClient();
        supabase.auth.getUser().then(async ({ data }) => {
            setEmail(data.user?.email ?? null);
            const fullName = data.user?.user_metadata?.full_name as string | undefined;
            setFirstName(fullName ? fullName.trim().split(/\s+/)[0] : null);
            if (data.user) {
                const { data: profile } = await supabase.from("profiles").select("role").eq("id", data.user.id).maybeSingle();
                setIsCore(profile?.role === "core");
            }
        });
    }, []);

    return (
        <nav className="bg-white border-b border-gray-200 sticky top-0 z-30 shadow-sm">
            <div className="container mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
                <Link href="/dashboard" className="flex items-center gap-2 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/brand/heart-emblem.jpg" alt="HEART Score Economic Model (HEART, HEART-AI)" className="h-9 w-9 rounded-lg" />
                    <span className="hidden md:block leading-tight">
                        <span className="block text-sm font-bold text-brand-800">HEART Score Economic Model</span>
                        <span className="block text-[11px] text-gray-500">(HEART, HEART-AI)</span>
                    </span>
                </Link>

                <div className="flex flex-wrap items-center gap-1">
                    {NAV_LINKS.filter((link) => isCore || !link.coreOnly).map((link) => {
                        const active = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${active
                                    ? "bg-brand-600 text-white"
                                    : "bg-gray-100 hover:bg-gray-200 text-gray-700"
                                    }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </div>

                <div className="flex items-center gap-3 shrink-0" data-clarity-mask="true">
                    {firstName ? (
                        <span className="text-xs text-gray-600 hidden sm:inline">
                            Hello, <span className="font-semibold text-gray-800">{firstName}</span> 👋
                        </span>
                    ) : (
                        email && (
                            <span className="text-xs text-gray-500 hidden sm:inline">{email}</span>
                        )
                    )}
                    <form action="/auth/signout" method="POST">
                        <button
                            type="submit"
                            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 transition-colors"
                        >
                            Sign out
                        </button>
                    </form>
                </div>
            </div>
        </nav>
    );
}
