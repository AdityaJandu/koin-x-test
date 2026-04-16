"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Info } from "lucide-react";

export default function DisclaimerBanner() {
  const [open, setOpen] = useState(false);

  return (
    <div className="disclaimer-banner">
      <button
        className="disclaimer-toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span className="disclaimer-toggle-left">
          <Info size={14} />
          <span>Important Notes &amp; Disclaimers</span>
        </span>
        {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {open && (
        <ul className="disclaimer-list">
          <li>
            Tax-loss harvesting is currently not allowed under Indian tax
            regulations. Please consult your tax advisor before making any
            decisions.
          </li>
          <li>
            Tax-loss harvesting does not apply to derivatives or futures. These
            are handled separately as business income under tax rules.
          </li>
          <li>
            Price and market value data is fetched from Coingecko, not from
            individual exchanges. As a result, values may slightly differ from
            the ones on your exchange.
          </li>
          <li>
            Some countries do not have a short-term / long-term bifurcation.
            For now, we are calculating everything as long-term.
          </li>
          <li>
            Only realized losses are considered for harvesting. Unrealized
            losses in held assets are not counted.
          </li>
        </ul>
      )}
    </div>
  );
}
