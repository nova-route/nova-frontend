import { useState } from "react";
import RoutingPathDiagram from "./components/RoutingPathDiagram";
import { useSwapRoute } from "./hooks/useSwapRoute";

interface RouteResponse {
  path: string[];
  inputAmount: number;
  expectedOutput: number;
  totalFeeAmount: number;
  feePercentage: string;
  estimatedGas: string;
  hops: number;
}

interface ApiError {
  error: string;
}

export default function App() {
  const [fromToken, setFromToken] = useState("XLM");
  const [toToken, setToToken] = useState("USDC");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [route, setRoute] = useState<RouteResponse | null>(null);
  const [walletConnected, setWalletConnected] = useState(false);

  // Use new routing hook
  const {
    bestRoute,
    poolPath,
    priceImpact,
    loading: routeLoading,
    error: routeError,
    calculateRoute,
  } = useSwapRoute();

  const tokens = ["XLM", "USDC", "USDT", "ETH", "BTC"];

  const handleFindRoute = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setRoute(null);

    if (!amount || parseFloat(amount) <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    if (fromToken === toToken) {
      setError("Source and destination tokens must be different");
      return;
    }

    setLoading(true);

    try {
      // Try new API first (with BigInt support)
      const amountInWei = BigInt(Math.floor(parseFloat(amount) * 1e18));
      const success = await calculateRoute(fromToken, toToken, amountInWei);

      if (!success) {
        // Fallback to old API if new one fails
        const params = new URLSearchParams({
          fromToken,
          toToken,
          amount,
        });

        const response = await fetch(
          `http://localhost:5001/api/swap-route?${params}`
        );

        if (!response.ok) {
          const errorData = (await response.json()) as ApiError;
          throw new Error(errorData.error || "Failed to find route");
        }

        const data = (await response.json()) as RouteResponse;
        setRoute(data);
      }
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Unknown error occurred";
      setError(
        errorMessage.includes("fetch")
          ? "Backend server not running. Please start the backend on http://localhost:5001"
          : errorMessage
      );
    } finally {
      setLoading(false);
    }
  };

  const toggleWallet = () => {
    setWalletConnected(!walletConnected);
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <div style={styles.headerContent}>
          <div style={styles.logo}>
            <h1 style={styles.logoText}>NovaRoute</h1>
            <p style={styles.subtitle}>DeFi Multi-Hop Routing Engine</p>
          </div>
          <button
            onClick={toggleWallet}
            style={{
              ...styles.walletButton,
              backgroundColor: walletConnected
                ? "var(--success)"
                : "var(--accent)",
            }}
          >
            {walletConnected ? "✓ Connected (Simulated)" : "Connect Freighter Wallet"}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main style={styles.main}>
        <div style={styles.contentWrapper}>
          {/* Form Card */}
          <section style={styles.card}>
            <h2 style={styles.cardTitle}>Find Optimal Swap Route</h2>
            <form onSubmit={handleFindRoute} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Source Token</label>
                <select
                  value={fromToken}
                  onChange={(e) => setFromToken(e.target.value)}
                  style={styles.select}
                >
                  {tokens.map((token) => (
                    <option key={token} value={token}>
                      {token}
                    </option>
                  ))}
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Destination Token</label>
                <select
                  value={toToken}
                  onChange={(e) => setToToken(e.target.value)}
                  style={styles.select}
                >
                  {tokens.map((token) => (
                    <option key={token} value={token}>
                      {token}
                    </option>
                  ))}
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Amount</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  step="0.01"
                  min="0"
                  style={styles.input}
                />
              </div>

              {(error || routeError) && (
                <div style={styles.errorAlert}>{error || routeError}</div>
              )}

              <button
                type="submit"
                disabled={loading || routeLoading}
                style={{
                  ...styles.submitButton,
                  opacity: loading || routeLoading ? 0.6 : 1,
                  cursor: loading || routeLoading ? "not-allowed" : "pointer",
                }}
              >
                {loading || routeLoading ? "Finding Route..." : "Find Optimal Route"}
              </button>
            </form>
          </section>

          {/* New Routing Visualization */}
          {(bestRoute || route) && (
            <section style={styles.resultsSection}>
              {/* Display new component if using new API */}
              {bestRoute && priceImpact !== null && (
                <RoutingPathDiagram
                  bestRoute={bestRoute}
                  poolPath={poolPath}
                  priceImpact={priceImpact}
                />
              )}

              {/* Legacy route visualization for old API */}
              {route && !bestRoute && (
                <>
                  {/* Route Path Visualization */}
                  <div style={styles.card}>
                    <h2 style={styles.cardTitle}>Optimal Route Path</h2>
                    <div style={styles.pathVisualization}>
                      {route.path.map((token, index) => (
                        <div key={index} style={styles.pathContainer}>
                          <div style={styles.tokenBadge}>{token}</div>
                          {index < route.path.length - 1 && (
                            <div style={styles.arrow}>➡️</div>
                          )}
                        </div>
                      ))}
                    </div>
                    <div style={styles.hopsInfo}>
                      <span style={styles.hopsLabel}>Total Hops:</span>
                      <span style={styles.hopsBadge}>{route.hops}</span>
                    </div>
                  </div>

                  {/* Metrics Dashboard */}
                  <div style={styles.metricsGrid}>
                    <div style={styles.metricCard}>
                      <h3 style={styles.metricLabel}>Input Amount</h3>
                      <p style={styles.metricValue}>
                        {route.inputAmount} {fromToken}
                      </p>
                    </div>

                    <div style={styles.metricCard}>
                      <h3 style={styles.metricLabel}>Expected Output</h3>
                      <p style={styles.metricValue}>
                        {route.expectedOutput.toFixed(8)} {toToken}
                      </p>
                    </div>

                    <div style={styles.metricCard}>
                      <h3 style={styles.metricLabel}>Total Fees</h3>
                      <p style={styles.metricValue}>
                        {route.totalFeeAmount.toFixed(8)} {fromToken}
                      </p>
                      <p style={styles.metricSubtext}>{route.feePercentage}</p>
                    </div>

                    <div style={styles.metricCard}>
                      <h3 style={styles.metricLabel}>Estimated Gas</h3>
                      <p style={styles.metricValue}>{route.estimatedGas}</p>
                    </div>
                  </div>

                  {/* Trade Summary */}
                  <div style={styles.card}>
                    <h2 style={styles.cardTitle}>Trade Summary</h2>
                    <div style={styles.summaryGrid}>
                      <div style={styles.summaryRow}>
                        <span style={styles.summaryLabel}>Exchange Rate:</span>
                        <span style={styles.summaryValue}>
                          1 {fromToken} = {(route.expectedOutput / route.inputAmount).toFixed(8)}{" "}
                          {toToken}
                        </span>
                      </div>
                      <div style={styles.summaryRow}>
                        <span style={styles.summaryLabel}>Route Length:</span>
                        <span style={styles.summaryValue}>{route.path.length} tokens</span>
                      </div>
                      <div style={styles.summaryRow}>
                        <span style={styles.summaryLabel}>Fee Impact:</span>
                        <span style={styles.summaryValue}>{route.feePercentage}</span>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </section>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>NovaRoute PoC v2.0 | Backend: http://localhost:5001</p>
      </footer>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    backgroundColor: "var(--bg-primary)",
    color: "var(--text-primary)",
  },

  header: {
    backgroundColor: "var(--bg-secondary)",
    borderBottom: "1px solid var(--border)",
    padding: "1.5rem 2rem",
    position: "sticky",
    top: 0,
    zIndex: 100,
  },

  headerContent: {
    maxWidth: "1200px",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  logo: {
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
  },

  logoText: {
    fontSize: "1.75rem",
    fontWeight: "700",
    margin: 0,
  },

  subtitle: {
    fontSize: "0.875rem",
    color: "var(--text-secondary)",
    margin: 0,
  },

  walletButton: {
    padding: "0.625rem 1.25rem",
    fontSize: "0.875rem",
    fontWeight: "600",
    border: "none",
    borderRadius: "0.5rem",
    cursor: "pointer",
    color: "white",
    transition: "all 0.3s ease",
  },

  main: {
    flex: 1,
    padding: "2rem",
    maxWidth: "1200px",
    margin: "0 auto",
    width: "100%",
  },

  contentWrapper: {
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
  },

  card: {
    backgroundColor: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "0.75rem",
    padding: "2rem",
  },

  cardTitle: {
    fontSize: "1.25rem",
    fontWeight: "600",
    marginBottom: "1.5rem",
    color: "var(--accent)",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },

  formGroup: {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem",
  },

  label: {
    fontSize: "0.875rem",
    fontWeight: "600",
    color: "var(--text-secondary)",
  },

  select: {
    padding: "0.75rem",
    backgroundColor: "var(--bg-tertiary)",
    color: "var(--text-primary)",
    border: "1px solid var(--border)",
    borderRadius: "0.5rem",
    fontSize: "0.875rem",
    cursor: "pointer",
    transition: "border-color 0.3s ease",
  },

  input: {
    padding: "0.75rem",
    backgroundColor: "var(--bg-tertiary)",
    color: "var(--text-primary)",
    border: "1px solid var(--border)",
    borderRadius: "0.5rem",
    fontSize: "0.875rem",
    transition: "border-color 0.3s ease",
  },

  submitButton: {
    padding: "0.875rem",
    backgroundColor: "var(--accent)",
    color: "white",
    border: "none",
    borderRadius: "0.5rem",
    fontSize: "0.875rem",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s ease",
    marginTop: "1rem",
  },

  errorAlert: {
    padding: "1rem",
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    color: "var(--error)",
    border: "1px solid var(--error)",
    borderRadius: "0.5rem",
    fontSize: "0.875rem",
  },

  resultsSection: {
    display: "flex",
    flexDirection: "column",
    gap: "2rem",
  },

  pathVisualization: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexWrap: "wrap",
    gap: "1rem",
    padding: "2rem",
    backgroundColor: "var(--bg-tertiary)",
    borderRadius: "0.5rem",
    minHeight: "120px",
  },

  pathContainer: {
    display: "flex",
    alignItems: "center",
    gap: "1rem",
  },

  tokenBadge: {
    padding: "0.75rem 1.25rem",
    backgroundColor: "var(--accent)",
    color: "white",
    borderRadius: "0.375rem",
    fontWeight: "600",
    fontSize: "0.875rem",
  },

  arrow: {
    fontSize: "1.5rem",
    color: "var(--accent)",
  },

  hopsInfo: {
    display: "flex",
    alignItems: "center",
    gap: "0.75rem",
    marginTop: "1rem",
    paddingTop: "1rem",
    borderTop: "1px solid var(--border)",
  },

  hopsLabel: {
    color: "var(--text-secondary)",
    fontSize: "0.875rem",
    fontWeight: "600",
  },

  hopsBadge: {
    backgroundColor: "var(--bg-tertiary)",
    padding: "0.375rem 0.75rem",
    borderRadius: "0.375rem",
    fontWeight: "700",
    color: "var(--accent)",
  },

  metricsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "1.5rem",
  },

  metricCard: {
    backgroundColor: "var(--bg-secondary)",
    border: "1px solid var(--border)",
    borderRadius: "0.75rem",
    padding: "1.5rem",
    textAlign: "center",
  },

  metricLabel: {
    fontSize: "0.875rem",
    color: "var(--text-secondary)",
    fontWeight: "600",
    margin: "0 0 0.75rem 0",
  },

  metricValue: {
    fontSize: "1.5rem",
    fontWeight: "700",
    color: "var(--success)",
    margin: "0.5rem 0",
    wordBreak: "break-word",
  },

  metricSubtext: {
    fontSize: "0.75rem",
    color: "var(--text-secondary)",
    margin: "0.5rem 0 0 0",
  },

  summaryGrid: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },

  summaryRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem",
    backgroundColor: "var(--bg-tertiary)",
    borderRadius: "0.5rem",
  },

  summaryLabel: {
    color: "var(--text-secondary)",
    fontSize: "0.875rem",
    fontWeight: "600",
  },

  summaryValue: {
    color: "var(--text-primary)",
    fontSize: "0.875rem",
    fontWeight: "700",
  },

  footer: {
    backgroundColor: "var(--bg-secondary)",
    borderTop: "1px solid var(--border)",
    padding: "1.5rem 2rem",
    textAlign: "center",
    fontSize: "0.875rem",
    color: "var(--text-secondary)",
  },
};
