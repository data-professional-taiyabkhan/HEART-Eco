import type { Metadata } from "next";
import LegalDocument from "@/components/LegalDocument";
import { TERMS_OF_USE } from "@/lib/legal";

export const metadata: Metadata = {
    title: "Terms of Use — HEART Score Economic Model (HEART, HEART-AI)",
    description: "Terms governing access to ecoheartai.com and the HEART-AI Assistant.",
};

export default function TermsPage() {
    return <LegalDocument doc={TERMS_OF_USE} eyebrow="Terms of Use" />;
}
