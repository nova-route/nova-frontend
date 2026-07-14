/**
 * useSwapRoute Hook
 * 
 * Manages swap route calculation state and API communication
 * Parses the backend response and exposes routing path and metrics
 */

import { useState } from "react";

export interface RouteData {
  success: boolean;
  data: {
    bestRoute: string[];
    poolPath: string[];
    expectedAmountOut: string;
    priceImpact: number;
    totalFeesApplied: string;
  };
}

interface SwapRouteState {
  bestRoute: string[] | null;
  poolPath: string[];
  priceImpact: number | null;
  expectedAmountOut: string | null;
  totalFeesApplied: string | null;
  loading: boolean;
  error: string | null;
}

const initialState: SwapRouteState = {
  bestRoute: null,
  poolPath: [],
  priceImpact: null,
  expectedAmountOut: null,
  totalFeesApplied: null,
  loading: false,
  error: null,
};

export const useSwapRoute = () => {
  const [state, setState] = useState<SwapRouteState>(initialState);

  const calculateRoute = async (
    tokenIn: string,
    tokenOut: string,
    amountIn: bigint
  ): Promise<boolean> => {
    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      // Convert BigInt to string for URL parameter
      const amountInStr = amountIn.toString();

      const params = new URLSearchParams({
        tokenIn: tokenIn.toUpperCase(),
        tokenOut: tokenOut.toUpperCase(),
        amountIn: amountInStr,
      });

      const response = await fetch(
        `http://localhost:5001/api/route?${params}`
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(
          errorData.error || `HTTP ${response.status}: Failed to calculate route`
        );
      }

      const data = (await response.json()) as RouteData;

      if (!data.success) {
        throw new Error(data.data?.bestRoute ? "Invalid response format" : "Route calculation failed");
      }

      // Update state with route data
      setState({
        bestRoute: data.data.bestRoute,
        poolPath: data.data.poolPath,
        priceImpact: data.data.priceImpact,
        expectedAmountOut: data.data.expectedAmountOut,
        totalFeesApplied: data.data.totalFeesApplied,
        loading: false,
        error: null,
      });

      return true;
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Unknown error occurred";
      setState((prev) => ({
        ...prev,
        loading: false,
        error: errorMessage,
      }));
      return false;
    }
  };

  const clearRoute = () => {
    setState(initialState);
  };

  return {
    ...state,
    calculateRoute,
    clearRoute,
  };
};
