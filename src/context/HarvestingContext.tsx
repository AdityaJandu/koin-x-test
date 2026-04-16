"use client";

import React, {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    ReactNode,
} from "react";
import { HoldingType, CapitalGainType } from "@/types/type";
import { HoldingData } from "@/lib/holding-api";
import { CapitalGainData } from "@/lib/capital-gain-api";

interface HarvestingContextType {
    holdings: HoldingType[];
    baseCapitalGains: CapitalGainType | null;
    afterCapitalGains: CapitalGainType | null;
    selectedCoins: Set<string>;
    loadingHoldings: boolean;
    loadingGains: boolean;
    error: string | null;
    toggleHolding: (coinId: string) => void;
    toggleAll: () => void;
    isAllSelected: boolean;
    showAll: boolean;
    setShowAll: (v: boolean) => void;
}

const HarvestingContext = createContext<HarvestingContextType | null>(null);

// Unique key per holding row (coin + coinName to handle duplicate coins)
export const holdingKey = (h: HoldingType) => `${h.coin}__${h.coinName}`;

export function HarvestingProvider({ children }: { children: ReactNode }) {
    const [holdings, setHoldings] = useState<HoldingType[]>([]);
    const [baseCapitalGains, setBaseCapitalGains] = useState<CapitalGainType | null>(null);
    const [selectedCoins, setSelectedCoins] = useState<Set<string>>(new Set());
    const [loadingHoldings, setLoadingHoldings] = useState(true);
    const [loadingGains, setLoadingGains] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showAll, setShowAll] = useState(false);

    useEffect(() => {
        try {
            setHoldings(HoldingData);

            setBaseCapitalGains(CapitalGainData);
        } catch (error) {
            setError(error instanceof Error ? error.message : "Failed to load data");
        }
        finally {
            setLoadingGains(false);
            setLoadingHoldings(false);
        }

    }, []);

    const toggleHolding = useCallback((coinId: string) => {
        setSelectedCoins((prev) => {
            const next = new Set(prev);
            if (next.has(coinId)) next.delete(coinId);
            else next.add(coinId);
            return next;
        });
    }, []);

    const isAllSelected =
        holdings.length > 0 && selectedCoins.size === holdings.length;

    const toggleAll = useCallback(() => {
        if (isAllSelected) {
            setSelectedCoins(new Set());
        } else {
            setSelectedCoins(new Set(holdings.map(holdingKey)));
        }
    }, [holdings, isAllSelected]);

    // Compute after-harvesting capital gains
    const afterCapitalGains: CapitalGainType | null = baseCapitalGains
        ? (() => {
            let stcgProfits = baseCapitalGains.stcg.profits;
            let stcgLosses = baseCapitalGains.stcg.losses;
            let ltcgProfits = baseCapitalGains.ltcg.profits;
            let ltcgLosses = baseCapitalGains.ltcg.losses;

            for (const holding of holdings) {
                const key = holdingKey(holding);
                if (!selectedCoins.has(key)) continue;

                if (holding.stcg.gain > 0) stcgProfits += holding.stcg.gain;
                else stcgLosses += Math.abs(holding.stcg.gain);

                if (holding.ltcg.gain > 0) ltcgProfits += holding.ltcg.gain;
                else ltcgLosses += Math.abs(holding.ltcg.gain);
            }

            return {
                stcg: { profits: stcgProfits, losses: stcgLosses },
                ltcg: { profits: ltcgProfits, losses: ltcgLosses },
            };
        })()
        : null;

    return (
        <HarvestingContext.Provider
            value={{
                holdings,
                baseCapitalGains,
                afterCapitalGains,
                selectedCoins,
                loadingHoldings,
                loadingGains,
                error,
                toggleHolding,
                toggleAll,
                isAllSelected,
                showAll,
                setShowAll,
            }}
        >
            {children}
        </HarvestingContext.Provider>
    );
}

export function useHarvesting() {
    const ctx = useContext(HarvestingContext);
    if (!ctx) throw new Error("useHarvesting must be used within HarvestingProvider");
    return ctx;
}
