
export type HoldingType = {
    coin: string,
    coinName: string,
    logo: string,
    currentPrice: number,
    totalHolding: number,
    averageBuyPrice: number,
    stcg: GainData,
    ltcg: GainData
};


export type GainData = {
    balance: number;
    gain: number;
}

export type CapitalGainCategory = {
    profits: number;
    losses: number;
}

export type CapitalGainType = {
    stcg: CapitalGainCategory;
    ltcg: CapitalGainCategory;
}





