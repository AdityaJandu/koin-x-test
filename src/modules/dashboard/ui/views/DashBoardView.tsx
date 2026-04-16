"use client";

import { useHarvesting } from "@/context/HarvestingContext";
import CapitalGainsCard from "../components/CapitalGainsCard";
import HoldingsTable from "../components/HoldingsTable";
import DisclaimerBanner from "../components/DisclaimerBanner";

function computeRealised(gains: { stcg: { profits: number; losses: number }; ltcg: { profits: number; losses: number } } | null) {
    if (!gains) return 0;
    return (
        gains.stcg.profits -
        gains.stcg.losses +
        gains.ltcg.profits -
        gains.ltcg.losses
    );
}

export default function DashBoardView() {
    const { baseCapitalGains, afterCapitalGains, loadingGains } = useHarvesting();

    const preRealised = computeRealised(baseCapitalGains);
    const afterRealised = computeRealised(afterCapitalGains);
    const savings = preRealised > afterRealised ? preRealised - afterRealised : null;

    return (
        <main className="page">
            {/* Header */}
            <header className="page-header">
                <div className="logo">
                    <span className="logo-koin">Koin</span>
                    <span className="logo-x">X</span>
                    <sup className="logo-star">✦</sup>
                </div>
            </header>

            <div className="content">
                {/* Title row */}
                <div className="title-row">
                    <h1 className="page-title">Tax Harvesting</h1>
                    <a href="#" className="how-it-works">
                        How it works?
                    </a>
                </div>

                {/* Disclaimer */}
                <DisclaimerBanner />

                {/* Capital Gains Cards */}
                <div className="cards-grid">
                    <CapitalGainsCard
                        title="Pre Harvesting"
                        gains={baseCapitalGains}
                        variant="pre"
                        loading={loadingGains}
                    />
                    <CapitalGainsCard
                        title="After Harvesting"
                        gains={afterCapitalGains}
                        variant="after"
                        savings={savings}
                        loading={loadingGains}
                    />
                </div>

                {/* Holdings Table */}
                <HoldingsTable />
            </div>
        </main>
    );
}
