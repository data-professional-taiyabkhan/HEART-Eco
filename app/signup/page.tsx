"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import AuthShell from "@/components/AuthShell";
import AuthField from "@/components/AuthField";
import { IP_NOTICE } from "@/lib/brand";

export default function SignupPage() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [acceptedTerms, setAcceptedTerms] = useState(false);
    const [termsError, setTermsError] = useState(false);
    const [showNotice, setShowNotice] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        if (password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        if (!acceptedTerms) {
            setTermsError(true);
            return;
        }

        setLoading(true);
        try {
            const supabase = createClient();
            const { data, error: signUpError } = await supabase.auth.signUp({
                email,
                password,
                options: {
                    // Acceptance is stored on the profile by the database trigger. The membership
                    // tier is NOT sent from here: the trigger always sets launch_complimentary.
                    data: {
                        full_name: fullName,
                        accepted_terms_ip: true,
                        accepted_terms_ip_at: new Date().toISOString(),
                    },
                    emailRedirectTo: `${(process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/+$/, "")}/auth/callback`,
                },
            });
            if (signUpError) {
                setError(signUpError.message);
                return;
            }
            // With email confirmation on, Supabase returns success with no identities
            // when the email is already registered, and sends no email.
            if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
                setError("An account with this email already exists. Please sign in instead.");
                return;
            }
            setSubmitted(true);
        } catch (err) {
            setError(err instanceof Error ? err.message : String(err));
        } finally {
            setLoading(false);
        }
    };

    const card = "bg-white rounded-3xl shadow-xl shadow-brand-900/5 border border-slate-100 p-8 sm:p-10";

    if (submitted) {
        return (
            <AuthShell>
                <div className={`${card} text-center`}>
                    <div className="mx-auto mb-5 h-14 w-14 rounded-2xl bg-brand-50 text-brand-600 flex items-center justify-center text-2xl">✉</div>
                    <h1 className="text-2xl font-bold text-slate-900">Check your email</h1>
                    <p className="mt-3 text-sm text-slate-600">
                        We sent a confirmation link to <span className="font-semibold text-slate-900">{email}</span>.
                        Click it to activate your account. It may take a minute, and it can land in spam.
                    </p>
                    <Link href="/login" className="inline-block mt-8 text-brand-600 font-semibold hover:underline text-sm">
                        Back to sign in
                    </Link>
                </div>
            </AuthShell>
        );
    }

    return (
        <AuthShell>
            <div className={card}>
                <h1 className="text-3xl font-bold text-slate-900">Member Registration</h1>
                <p className="mt-2 text-sm text-slate-500">Complimentary member access to HEART Scores, rankings and the HEART-AI Assistant (capped daily queries).</p>

                <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                    <AuthField label="Full name" type="text" value={fullName} onChange={setFullName} autoComplete="name" placeholder="Jane Smith" />
                    <AuthField label="Email" type="email" value={email} onChange={setEmail} autoComplete="email" placeholder="you@example.com" />
                    <AuthField label="Password" type="password" value={password} onChange={setPassword} autoComplete="new-password" placeholder="At least 8 characters" />
                    <AuthField label="Confirm password" type="password" value={confirmPassword} onChange={setConfirmPassword} autoComplete="new-password" placeholder="Repeat your password" />

                    <div>
                        <label className={`flex gap-3 items-start rounded-xl border px-4 py-3 cursor-pointer transition ${termsError ? "border-red-300 bg-red-50" : "border-slate-200 bg-slate-50 hover:border-brand-200"}`}>
                            <input
                                type="checkbox"
                                checked={acceptedTerms}
                                onChange={(e) => {
                                    setAcceptedTerms(e.target.checked);
                                    if (e.target.checked) setTermsError(false);
                                }}
                                aria-required="true"
                                aria-invalid={termsError}
                                aria-describedby="terms-help"
                                className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-brand-600 accent-[#0072D6] focus:ring-brand-500"
                            />
                            {/* Same wording as TERMS_CHECKBOX_LABEL, with the two policies as links. */}
                            <span className="text-sm text-slate-700 leading-snug">
                                I agree to the{" "}
                                <Link href="/terms" target="_blank" className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800">
                                    Terms of Use
                                </Link>
                                ,{" "}
                                <Link href="/privacy" target="_blank" className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800">
                                    Privacy Policy
                                </Link>
                                , Non-Redistribution Policy, and IP Attribution requirements
                            </span>
                        </label>
                        <div id="terms-help" className="mt-2 flex items-center justify-between gap-3 px-1">
                            {termsError ? (
                                <p role="alert" className="text-sm font-medium text-red-700">You must agree to continue.</p>
                            ) : (
                                <span />
                            )}
                            <button
                                type="button"
                                onClick={() => setShowNotice((v) => !v)}
                                className="text-xs font-semibold text-brand-600 hover:underline shrink-0"
                                aria-expanded={showNotice}
                            >
                                {showNotice ? "Hide IP & Usage Notice" : "Read IP & Usage Notice"}
                            </button>
                        </div>
                        {showNotice && (
                            <div className="mt-2 max-h-48 overflow-y-auto rounded-xl border border-brand-100 bg-brand-50/60 px-4 py-3 text-xs leading-relaxed text-slate-700">
                                {IP_NOTICE}{" "}
                                <Link href="/about#ip-notice" target="_blank" className="font-semibold text-brand-700 hover:underline">
                                    Open on About HEART
                                </Link>
                            </div>
                        )}
                    </div>

                    {error && (
                        <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-100 rounded-xl px-4 py-3">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-700 active:scale-[0.99] disabled:opacity-60 text-white font-semibold shadow-lg shadow-brand-600/25 transition"
                    >
                        {loading ? "Registering..." : "Register as a Member"}
                    </button>
                </form>

                <p className="text-sm text-slate-500 mt-8 text-center">
                    Already have an account?{" "}
                    <Link href="/login" className="text-brand-600 font-semibold hover:underline">
                        Sign in
                    </Link>
                </p>
            </div>
        </AuthShell>
    );
}
