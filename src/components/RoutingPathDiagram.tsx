/**
 * RoutingPathDiagram Component
 * 
 * Renders an animated visual routing path showing multi-hop token swaps
 * with neon-cyan arrows and responsive node-based flow diagram
 */

import React from "react";
import { PriceImpactMetrics } from "./PriceImpactMetrics";

interface RoutingPathDiagramProps {
  bestRoute: string[];
  poolPath: string[];
  priceImpact: number;
}

export const RoutingPathDiagram: React.FC<RoutingPathDiagramProps> = ({
  bestRoute,
  poolPath,
  priceImpact,
}) => {
  return (
    <div className="w-full space-y-6">
      {/* Main Routing Flow Diagram */}
      <div className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 border border-slate-700 rounded-lg p-8 overflow-x-auto">
        {/* Animated Header */}
        <div className="mb-8">
          <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-cyan-300 mb-2">
            Optimal Routing Path
          </h3>
          <p className="text-sm text-slate-400">
            {bestRoute.length - 1} hop{bestRoute.length - 1 !== 1 ? "s" : ""} •{" "}
            {poolPath.length} pool{poolPath.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Node-Based Flow Diagram */}
        <div className="flex items-center justify-center gap-3 min-h-24 flex-wrap lg:flex-nowrap">
          {bestRoute.map((token, index) => (
            <React.Fragment key={`token-${index}`}>
              {/* Token Node */}
              <div className="flex flex-col items-center gap-2">
                {/* Token Badge */}
                <div className="relative group">
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-cyan-400 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-300 animate-pulse"></div>
                  <div className="relative px-6 py-3 bg-slate-900 rounded-xl border border-cyan-400/30 group-hover:border-cyan-400/60 transition duration-300">
                    <span className="text-lg font-bold text-cyan-300 tracking-wider">
                      {token}
                    </span>
                  </div>
                </div>

                {/* Pool Label (under token badge) */}
                {index < poolPath.length && (
                  <div className="text-xs px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-400 font-mono">
                    {poolPath[index]}
                  </div>
                )}
              </div>

              {/* Arrow Connector */}
              {index < bestRoute.length - 1 && (
                <div className="hidden lg:flex items-center">
                  <div className="relative w-12 h-1 bg-gradient-to-r from-cyan-500/0 via-cyan-500 to-cyan-500/0">
                    {/* Animated Arrow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-300 to-transparent animate-pulse"></div>

                    {/* Arrow Head */}
                    <div className="absolute right-0 top-1/2 transform translate-x-0.5 -translate-y-1/2">
                      <div className="w-0 h-0 border-l-3 border-t-2 border-b-2 border-l-cyan-400 border-t-transparent border-b-transparent"></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Mobile Arrow Separator */}
              {index < bestRoute.length - 1 && (
                <div className="lg:hidden w-full text-center text-cyan-400 text-xl animate-bounce">
                  ↓
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Route Summary Stats */}
        <div className="mt-8 pt-6 border-t border-slate-700 grid grid-cols-2 md:grid-cols-3 gap-4">
          {/* Total Hops */}
          <div className="text-center">
            <p className="text-xs text-slate-400 font-semibold mb-1">TOTAL HOPS</p>
            <p className="text-2xl font-bold text-cyan-400">
              {bestRoute.length - 1}
            </p>
          </div>

          {/* Pools Used */}
          <div className="text-center">
            <p className="text-xs text-slate-400 font-semibold mb-1">POOLS USED</p>
            <p className="text-2xl font-bold text-cyan-400">{poolPath.length}</p>
          </div>

          {/* Route Tokens */}
          <div className="text-center col-span-2 md:col-span-1">
            <p className="text-xs text-slate-400 font-semibold mb-1">TOKENS</p>
            <p className="text-sm font-mono text-cyan-300">
              {bestRoute.join(" → ")}
            </p>
          </div>
        </div>
      </div>

      {/* Price Impact Metrics Section */}
      <PriceImpactMetrics priceImpact={priceImpact} />
    </div>
  );
};

export default RoutingPathDiagram;
