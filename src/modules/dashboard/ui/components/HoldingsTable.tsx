"use client";

import { useHarvesting, holdingKey } from "@/context/HarvestingContext";
import { HoldingType } from "@/types/type";

const fmt = (n: number, decimals = 2) =>
  new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n);

const fmtSmart = (n: number) => {
  if (Math.abs(n) === 0) return "—";
  if (Math.abs(n) < 0.01) return n.toExponential(3);
  return `$${fmt(n)}`;
};

const fmtHolding = (n: number) => {
  if (Math.abs(n) < 1e-8) return n.toExponential(2);
  if (n > 1000) return fmt(n, 0);
  return fmt(n, 4);
};

function CoinLogo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="coin-logo-wrap">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={32}
        height={32}
        className="coin-logo"
        onError={(e) => {
          (e.target as HTMLImageElement).src =
            "https://koinx-statics.s3.ap-south-1.amazonaws.com/currencies/DefaultCoin.svg";
        }}
      />
    </div>
  );
}

function GainCell({ gain, balance, coin }: { gain: number; balance: number; coin: string }) {
  const isNeg = gain < 0;
  const isZero = gain === 0;
  if (isZero && balance === 0) return <span className="cell-neutral">—</span>;
  return (
    <div className="gain-cell">
      <span className={isNeg ? "negative" : "positive"}>
        {isNeg ? "" : "+"}
        {fmtSmart(gain)}
      </span>
      <span className="gain-cell-balance">
        {fmtHolding(balance)} {coin}
      </span>
    </div>
  );
}

function HoldingRow({ holding }: { holding: HoldingType }) {
  const { selectedCoins, toggleHolding } = useHarvesting();
  const key = holdingKey(holding);
  const selected = selectedCoins.has(key);

  return (
    <tr className={`holdings-row ${selected ? "holdings-row--selected" : ""}`}>
      <td className="holdings-td holdings-td--check">
        <input
          type="checkbox"
          className="holdings-checkbox"
          checked={selected}
          onChange={() => toggleHolding(key)}
          aria-label={`Select ${holding.coin}`}
        />
      </td>

      <td className="holdings-td">
        <div className="asset-cell">
          <CoinLogo src={holding.logo} alt={holding.coin} />
          <div className="asset-info">
            <span className="asset-symbol">{holding.coin}</span>
            <span className="asset-name">{holding.coinName}</span>
          </div>
        </div>
      </td>

      <td className="holdings-td">
        <div className="holding-cell">
          <span className="holding-amount">
            {fmtHolding(holding.totalHolding)} {holding.coin}
          </span>
          <span className="holding-avg">
            ₹{fmtHolding(holding.averageBuyPrice)}
          </span>
        </div>
      </td>

      <td className="holdings-td">
        <span className="current-price">
          ₹{fmtHolding(holding.currentPrice)}
        </span>
      </td>

      <td className="holdings-td">
        <GainCell
          gain={holding.stcg.gain}
          balance={holding.stcg.balance}
          coin={holding.coin}
        />
      </td>

      <td className="holdings-td">
        <GainCell
          gain={holding.ltcg.gain}
          balance={holding.ltcg.balance}
          coin={holding.coin}
        />
      </td>

      <td className="holdings-td">
        {selected ? (
          <span className="amount-to-sell">
            {fmtHolding(holding.totalHolding)} {holding.coin}
          </span>
        ) : (
          <span className="cell-neutral">—</span>
        )}
      </td>
    </tr>
  );
}

export default function HoldingsTable() {
  const {
    holdings,
    loadingHoldings,
    error,
    isAllSelected,
    toggleAll,
    showAll,
    setShowAll,
  } = useHarvesting();

  const PREVIEW_COUNT = 5;

  // Failsafe: Ensure holdings is an array before trying to slice or map it
  const safeHoldings = Array.isArray(holdings) ? holdings : [];
  const displayedHoldings = showAll ? safeHoldings : safeHoldings.slice(0, PREVIEW_COUNT);

  if (error) {
    return (
      <div className="error-state" style={{ padding: "2rem", textAlign: "center", color: "red" }}>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <section className="holdings-section">
      <h2 className="holdings-title">Holdings</h2>

      <div className="table-wrap">
        <table className="holdings-table">
          <thead>
            <tr className="holdings-header-row">
              <th className="holdings-th holdings-th--check">
                <input
                  type="checkbox"
                  className="holdings-checkbox"
                  checked={isAllSelected}
                  onChange={toggleAll}
                  aria-label="Select all"
                />
              </th>
              <th className="holdings-th">Asset</th>
              <th className="holdings-th">
                <div>Holdings</div>
                <div className="th-sub">Avg Buy Price</div>
              </th>
              <th className="holdings-th">Total Current Value</th>
              <th className="holdings-th">Short-term</th>
              <th className="holdings-th">Long-term</th>
              <th className="holdings-th">Amount to Sell</th>
            </tr>
          </thead>
          <tbody>
            {loadingHoldings ? (
              Array.from({ length: PREVIEW_COUNT }).map((_, i) => (
                <tr key={i} className="holdings-row">
                  {Array.from({ length: 7 }).map((_, j) => (
                    <td key={j} className="holdings-td">
                      <div className="skeleton-line w-full h-4" />
                    </td>
                  ))}
                </tr>
              ))
            ) : displayedHoldings.length > 0 ? (
              displayedHoldings.map((h) => (
                <HoldingRow key={holdingKey(h)} holding={h} />
              ))
            ) : (
              <tr>
                <td colSpan={7} style={{ textAlign: "center", padding: "3rem", color: "#666" }}>
                  No holdings data available. Make sure your Context Provider is returning the data correctly.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {!loadingHoldings && safeHoldings.length > PREVIEW_COUNT && (
        <button
          className="view-all-btn"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "View Less" : `View All (${safeHoldings.length})`}
        </button>
      )}
    </section>
  );
}