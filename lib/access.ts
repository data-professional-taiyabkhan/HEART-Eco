// Two access levels (Khurshid's voice notes of 4 Dec 2026):
//   core   — Khurshid, Taiyab, Asif: the full platform, unchanged.
//   member — launch subscribers: Dashboard headline view, Doctrine, restricted HEART-AI.
// Members must never receive formula inputs (sector contributions, HDI, GINI,
// country GDP share of global GDP, adjusted PCI/HDI, debt/interest/trade detail),
// so every check below runs on the server and fails closed to "member".

import type { SupabaseClient } from "@supabase/supabase-js";

export type Role = "core" | "member";

/** Pages members cannot open (redirected to /dashboard). */
export const CORE_ONLY_PAGES = ["/compare", "/calculator"];

/** APIs members cannot call (403). */
export const CORE_ONLY_APIS = ["/api/countries", "/api/calculate"];

export function isCoreOnlyPath(pathname: string): boolean {
    return [...CORE_ONLY_PAGES, ...CORE_ONLY_APIS].some(
        (p) => pathname === p || pathname.startsWith(`${p}/`)
    );
}

/** Reads the caller's role from their own profile row (RLS: read own). Any error → "member". */
export async function getRole(supabase: SupabaseClient, userId: string | undefined | null): Promise<Role> {
    if (!userId) return "member";
    try {
        const { data, error } = await supabase.from("profiles").select("role").eq("id", userId).maybeSingle();
        if (error) return "member";
        return data?.role === "core" ? "core" : "member";
    } catch {
        return "member";
    }
}
