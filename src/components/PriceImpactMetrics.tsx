/**
 * PriceImpactMetrics Component
 * 
 * Displays price impact with dynamic color coding:
 * - Neon emerald for low impact (< 1%)
 * - Neon yellow for moderate impact (1-3%)
 * - Flashing neon red with warning icon for high impact (> 3%)
 */

import React from "react";

interface PriceImpactMetricsProps {
  priceImpact: number;
}

export const PriceImpactMetrics: React.FC<PriceImpactMetricsProps> = ({
  priceImpact,
}) => {
  // Determine impact level and styling
  const getImpactConfig = (impact: number) => {
    if (impact < 1) {
      return {
        level: "Low",
        bgClass: "bg-gradient-to-br from-emerald-900/40 to-emerald-900/20",
        borderClass: "border-emerald-400/40 hover:border-emerald-400/70",
        textClass: "text-emerald-300",
        labelClass: "text-emerald-400/80",
        badgeClass: "bg-emerald-500/20 text-emerald-300",
        icon: "✓",
        isWarning: false,
      };
    } else if (impact < 3) {
      return {
        level: "Moderate",
        bgClass: "bg-gradient-to-br from-yellow-900/40 to-yellow-900/20",
        borderClass: "border-yellow-400/40 hover:border-yellow-400/70",
        textClass: "text-yellow-300",
        labelClass: "text-yellow-400/80",
        badgeClass: "bg-yellow-500/20 text-yellow-300",
        icon: "⚠",
        isWarning: false,
      };
    } else {
      return {
        level: "High",
        bgClass: "bg-gradient-to-br from-red-900/40 to-red-900/20",
        borderClass: "border-red-400/40 hover:border-red-400/70 animate-pulse",
        textClass: "text-red-300 animate-pulse",
        labelClass: "text-red-400/80",
        badgeClass: "bg-red-500/20 text-red-300 animate-pulse",
        icon: "⚠️",
        isWarning: true,
      };
    }
  };

  const config = getImpactConfig(priceImpact);

  return (
    <div
      className={`w-full border rounded-lg p-6 transition-all duration-300 ${config.bgClass} ${config.borderClass}`}
    >
      <div className="space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h4 className="text-sm font-semibold text-slate-300 mb-1">
              PRICE IMPACT
            </h4>
            <p className={`text-xs ${config.labelClass} font-mono`}>
              Slippage from optimal execution
            </p>
          </div>
          {config.isWarning && (
            <div className="text-2xl animate-bounce">{config.icon}</div>
          )}
        </div>

        {/* Main Metric Display */}
        <div className="flex items-end gap-3">
          <div className={`text-4xl font-black ${config.textClass}`}>
            {priceImpact.toFixed(3)}%
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-bold ${config.badgeClass}`}>
            {config.level}
          </div>
        </div>

        {/* Visual Impact Bar */}
        <div className="space-y-2">
          <div className="w-full h-2 bg-slate-700/50 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-500 ${
                config.isWarning
                  ? "bg-gradient-to-r from-red-500 via-red-400 to-red-500 animate-pulse"
                  : config.level === "Moderate"
                    ? "bg-gradient-to-r from-yellow-500 to-yellow-400"
                    : "bg-gradient-to-r from-emerald-500 to-emerald-400"
              }`}
              style={{
                width: `${Math.min(priceImpact * 20, 100)}%`,
              }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-slate-400">
            <span>0%</span>
            <span>5%</span>
          </div>
        </div>

        {/* Impact Assessment */}
        <div className="pt-3 border-t border-slate-700/50">
          <p className={`text-xs leading-relaxed ${config.labelClass}`}>
            {priceImpact < 0.5
              ? "Excellent execution quality. Minimal slippage expected."
              : priceImpact < 1
                ? "Good execution quality with low slippage."
                : priceImpact < 2
                  ? "Acceptable slippage. Consider splitting the trade for better rates."
                  : priceImpact < 3
                    ? "Moderate slippage detected. Large trade on small liquidity pool."
                    : "⚠️ High slippage warning. Consider reducing amount or finding alternative route."}
          </p>
        </div>

        {/* Risk Indicators (for high impact) */}
        {config.isWarning && (
          <div className="pt-2 space-y-2 border-t border-red-500/30">
            <div className="flex items-center gap-2 text-xs text-red-300">
              <span className="text-lg">⚠️</span>
              <span>High price impact may result in significant slippage</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-red-300">
              <span className="text-lg">💡</span>
              <span>Consider setting tighter slippage tolerance or reducing amount</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PriceImpactMetrics;
