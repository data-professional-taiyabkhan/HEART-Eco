// Privacy Policy and Terms of Use — verbatim from the IP owner's email of 5 Dec 2026
// ("Action Required: Add Privacy Policy & Terms of Use to ecoheartai.com"). Do not paraphrase.

export type LegalBlock = { p: string } | { ul: string[] };
export type LegalSection = { heading: string; blocks: LegalBlock[] };
export type LegalDoc = { title: string; effective: string; sections: LegalSection[] };

export const PRIVACY_POLICY: LegalDoc = {
    title: "Privacy Policy – HEART Score Economic Model (ecoheartai.com)",
    effective: "Effective Date: December 5, 2026",
    sections: [
        {
            heading: "1. Overview & Launch Phase Scope",
            blocks: [
                {
                    p: 'HEART Score Economic Model ("HEART," "HEART-AI," "we," or "us"), founded and owned by Khurshid Imtiaz Ul Haque (Canada), respects your privacy. During our current Complimentary Launch Phase, access to ecoheartai.com is free of charge. We do not collect, process, or store any credit card, banking, or payment information.',
                },
            ],
        },
        {
            heading: "2. Information We Collect",
            blocks: [
                {
                    p: "When you register for a complimentary member account, we collect only the minimum personal information required to create and secure your account:",
                },
                {
                    ul: [
                        "Full Name",
                        "Email Address",
                        "Encrypted Account Password",
                        "Basic technical session logs (such as login timestamps and prompt usage counts to enforce our 24-hour fair-access allowance).",
                    ],
                },
            ],
        },
        {
            heading: "3. How We Use Your Information",
            blocks: [
                { p: "We use your information strictly to:" },
                {
                    ul: [
                        "Verify your identity and provide access to the HEART-AI Assistant, and Doctrine Rankings tools.",
                        "Maintain platform security and enforce fair-use prompt limits.",
                        "Send essential account notices or updates regarding new model releases (you may opt out of non-essential updates at any time).",
                    ],
                },
            ],
        },
        {
            heading: "4. Data Sharing & Protection",
            blocks: [
                {
                    p: "We never sell, rent, or trade your personal information to third parties, advertisers, or data brokers. Your data is stored securely and accessed only as necessary to operate and maintain the platform.",
                },
            ],
        },
        {
            heading: "5. Your Rights (Canada PIPEDA, EU GDPR, US CCPA)",
            blocks: [
                {
                    p: "Depending on your jurisdiction, you have the right to request access to, correction of, or permanent deletion of your personal account data at any time. To delete your account or submit a privacy inquiry, contact us at info@ecoheartai.com.",
                },
            ],
        },
        {
            heading: "6. Future Paid Subscriptions",
            blocks: [
                {
                    p: "If and when paid institutional or individual subscription tiers are introduced in the future, this Privacy Policy will be updated prior to collecting any billing information.",
                },
            ],
        },
    ],
};

export const TERMS_OF_USE: LegalDoc = {
    title: "Terms of Use – HEART Score Economic Model (ecoheartai.com)",
    effective: "Effective Date: December 5, 2026",
    sections: [
        {
            heading: "1. Acceptance of Terms",
            blocks: [
                {
                    p: "By registering for or accessing ecoheartai.com, you agree to be bound by these Terms of Use. If you do not agree, please do not use the platform.",
                },
            ],
        },
        {
            heading: "2. Intellectual Property Rights",
            blocks: [
                {
                    p: "All content on this platform—including the HEART Score Economic Model (HEART, HEART-AI), sovereign country scores, rankings, five-pillar frameworks, terminologies (ECOWARNATION, EDIRGE), graphics, and underlying methodologies—is the exclusive intellectual property of Khurshid Imtiaz Ul Haque, registered with the Government of Canada (2025–2026, Official IP Registration Number: 1235518). All rights are reserved.",
                },
                {
                    p: "(Note: The open-source HEART Equity Quality & Price Valuation Framework remains subject to explicit author attribution and licensing terms as published by the Founder.)",
                },
            ],
        },
        {
            heading: "3. Permitted Use & Strict Restrictions",
            blocks: [
                {
                    p: "Complimentary launch access is granted strictly for personal, educational, and non-commercial institutional evaluation. You agree NOT to:",
                },
                {
                    ul: [
                        "Copy, scrape, harvest, or bulk-download country scores, rankings, or HEART-AI outputs using automated bots or scripts.",
                        "Attempt to reverse-engineer, decompile, or reconstruct the proprietary formulas or weighting algorithms of the HEART Score Economic Model.",
                        "Resell, sublicense, redistribute, or publish platform data or AI outputs for commercial gain without prior written licensing approval from the Founder.",
                    ],
                },
            ],
        },
        {
            heading: "4. Fair-Use Prompt Allowance",
            blocks: [
                {
                    p: "Access to the HEART-AI Assistant is subject to a rolling 24-hour prompt allowance. We reserve the right to suspend or terminate accounts that abuse system limits or violate these Terms.",
                },
            ],
        },
        {
            heading: "5. No Investment Advice & AI Disclaimer",
            blocks: [
                {
                    p: "All rankings, forecasts, and AI outputs are provided strictly for research and educational purposes. Nothing on this site constitutes financial, investment, legal, or tax advice. AI responses may contain errors and must not be used as the sole basis for financial or policy decisions. Past scores and projections do not guarantee future performance.",
                },
            ],
        },
        {
            heading: "6. Governing Law & Contact",
            blocks: [
                {
                    p: "These Terms are governed by the laws of the Province of Ontario and the federal laws of Canada.",
                },
            ],
        },
    ],
};

/** Cookie banner text (5 Dec 2026, step 4). */
export const COOKIE_NOTICE =
    "We use essential cookies to manage member login sessions and improve your experience on ecoheartai.com. By continuing to use this site, you agree to our Privacy Policy and Terms of Use.";
