import { NextResponse } from "next/server";
import { parseExcelData } from "@/lib/parseExcel";

// The three headline totals for the top bar (Global GDP, population, trade).
// Kept separate from /api/countries so members never download per-country model inputs.
export async function GET() {
    try {
        const first = parseExcelData()[0];
        if (!first) return NextResponse.json({ error: "No data" }, { status: 500 });
        return NextResponse.json({
            globalGDP: first.globalGDP,
            totalGlobalPopulation: first.totalGlobalPopulation,
            totalGlobalTrade: first.totalGlobalTrade,
        });
    } catch (error) {
        console.error("Error loading global metrics:", error);
        return NextResponse.json({ error: "Failed to load global metrics" }, { status: 500 });
    }
}
