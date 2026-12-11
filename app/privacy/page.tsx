import type { Metadata } from "next";
import LegalDocument from "@/components/LegalDocument";
import { PRIVACY_POLICY } from "@/lib/legal";

export const metadata: Metadata = {
    title: "Privacy Policy — HEART Score Economic Model (HEART, HEART-AI)",
    description: "How ecoheartai.com collects, uses and protects member information.",
};

export default function PrivacyPage() {
    return <LegalDocument doc={PRIVACY_POLICY} eyebrow="Privacy Policy" />;
}
