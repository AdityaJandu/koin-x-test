"use client";

import { CapitalGainType } from "@/types/type";
import { Zap } from "lucide-react";

interface Props {
  title: string;
  gains: CapitalGainType | null;
  variant: "pre" | "after";
  savings?: number | null;
  loading?: boolean;
}

// Consider standardizing your currency symbol here instead of hardcoding $ and ₹
const CURRENCY_SYMBOL = "$";

const fmt = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(n);

const fmtSigned = (n: number) =>
  n >= 0 ? `${CURRENCY_SYMBOL}${fmt(n)}` : `-${CURRENCY_SYMBOL}${fmt(Math.abs(n))}`;

export default function CapitalGainsCard({
  title,
  gains,
  variant,
  savings,
  loading,
}: Props) {
  if (loading) {
    return (
      <div className={`gains-card gains-card--${variant} skeleton-card`}>
        {/* Note: Ensure these Tailwind classes are resolving correctly if the rest of the card uses custom CSS */}
        <div className="skeleton-line w-40 h-5 mb-4" />
        <div className="skeleton-line w-full h-3 mb-2" />
        <div className="skeleton-line w-full h-3 mb-2" />
        <div className="skeleton-line w-full h-3 mb-2" />
        <div className="skeleton-line w-3/4 h-5 mt-4" />
      </div>
    );
  }

  if (!gains) return null;

  // Assuming losses are stored as positive numbers in the data object
  const stcgNet = gains.stcg.profits - gains.stcg.losses;
  const ltcgNet = gains.ltcg.profits - gains.ltcg.losses;
  const realised = stcgNet + ltcgNet;

  return (
    <div className={`gains-card gains-card--${variant}`}>
      <h3 className="gains-card-title">{title}</h3>

      <div className="gains-grid">
        <div className="gains-grid-header">
          <span />
          <span>Short-term</span>
          <span>Long-term</span>
        </div>

        <div className="gains-grid-row">
          <span className="gains-grid-label">Profits</span>
          <span className="positive">
            {CURRENCY_SYMBOL}{fmt(gains.stcg.profits)}
          </span>
          <span className="positive">
            {CURRENCY_SYMBOL}{fmt(gains.ltcg.profits)}
          </span>
        </div>

        <div className="gains-grid-row">
          <span className="gains-grid-label">Losses</span>
          <span className="negative">
            -{CURRENCY_SYMBOL}{fmt(gains.stcg.losses)}
          </span>
          <span className="negative">
            -{CURRENCY_SYMBOL}{fmt(gains.ltcg.losses)}
          </span>
        </div>

        <div className="gains-grid-row gains-grid-row--net">
          <span className="gains-grid-label">Net Capital Gains</span>
          <span className={stcgNet < 0 ? "negative" : "positive"}>
            {fmtSigned(stcgNet)}
          </span>
          <span className={ltcgNet < 0 ? "negative" : "positive"}>
            {fmtSigned(ltcgNet)}
          </span>
        </div>
      </div>

      <div className="gains-realised">
        <span>Realised Capital Gains:</span>
        <span className={`gains-realised-value ${realised < 0 ? "negative" : "positive"}`}>
          {fmtSigned(realised)}
        </span>
      </div>

      {variant === "after" && savings != null && savings > 0 && (
        <div className="savings-badge">
          <Zap size={13} fill="currentColor" />
          <span>You're going to save {CURRENCY_SYMBOL}{fmt(savings)}</span>
        </div>
      )}
    </div>
  );
}