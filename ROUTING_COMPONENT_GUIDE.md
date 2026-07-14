# Routing Path Component Guide

## Overview

The NovaRoute frontend now includes a professional, responsive visual routing path component built with Tailwind CSS. This component visualizes multi-hop token swap routes with animated neon arrows and dynamic price impact metrics that adapt to the "Dark but Bright" theme.

## Components

### 1. RoutingPathDiagram Component

**File**: `src/components/RoutingPathDiagram.tsx`

Main visualization component that displays the complete routing path and metrics.

#### Features
- **Node-Based Flow Diagram**: Displays each token as a connected node
- **Animated Neon Arrows**: Cyan gradient arrows with pulse animations between tokens
- **Responsive Design**: Horizontal on desktop, vertical on mobile
- **Pool Labels**: Shows pool IDs used for each hop
- **Route Statistics**: Displays total hops, pools used, and complete route

#### Props
```typescript
interface RoutingPathDiagramProps {
  bestRoute: string[];          // e.g., ["XLM", "USDC", "ETH"]
  poolPath: string[];           // e.g., ["POOL-001", "POOL-003"]
  priceImpact: number;          // e.g., 0.0701 (percentage)
}
```

#### Usage
```typescript
import RoutingPathDiagram from "./components/RoutingPathDiagram";

<RoutingPathDiagram
  bestRoute={["XLM", "USDC", "ETH"]}
  poolPath={["POOL-001", "POOL-003"]}
  priceImpact={0.0701}
/>
```

#### Styling Details
- **Token Badges**: Cyan gradient glow with hover effects
- **Arrows**: Animated gradient lines with directional arrow heads
- **Statistics**: Clean grid layout with dark background
- **Theme**: Seamlessly integrates with existing dark theme

### 2. PriceImpactMetrics Component

**File**: `src/components/PriceImpactMetrics.tsx`

Dedicated component for displaying price impact with dynamic color coding and warnings.

#### Features
- **Dynamic Color Coding**:
  - **Emerald (< 1%)**: Low impact, excellent execution
  - **Yellow (1-3%)**: Moderate impact, acceptable slippage
  - **Red (> 3%)**: High impact, flashing warning with emoji icons
- **Visual Impact Bar**: Fills from 0-5% for quick visual assessment
- **Contextual Messages**: Provides trading recommendations based on impact level
- **Risk Indicators**: Warning icons and tips for high-impact trades

#### Props
```typescript
interface PriceImpactMetricsProps {
  priceImpact: number;  // e.g., 0.0701 (percentage)
}
```

#### Impact Levels

| Impact | Color | Animation | Message |
|--------|-------|-----------|---------|
| < 0.5% | Emerald | Static | Excellent execution quality |
| 0.5-1% | Emerald | Static | Good execution quality |
| 1-2% | Yellow | Static | Acceptable slippage |
| 2-3% | Yellow | Static | Moderate slippage detected |
| > 3% | Red | Pulsing | High slippage warning ⚠️ |

#### Usage
```typescript
import { PriceImpactMetrics } from "./components/PriceImpactMetrics";

<PriceImpactMetrics priceImpact={0.0701} />
```

### 3. useSwapRoute Hook

**File**: `src/hooks/useSwapRoute.ts`

React hook for managing swap route calculation and API communication.

#### Features
- **State Management**: Tracks route data, loading state, and errors
- **BigInt Support**: Handles arbitrary precision amounts
- **Error Handling**: Graceful error messages with helpful context
- **Type Safety**: Full TypeScript interfaces for response data

#### Interface
```typescript
interface RouteData {
  success: boolean;
  data: {
    bestRoute: string[];
    poolPath: string[];
    expectedAmountOut: string;
    priceImpact: number;
    totalFeesApplied: string;
  };
}
```

#### Return Value
```typescript
{
  bestRoute: string[] | null;
  poolPath: string[];
  priceImpact: number | null;
  expectedAmountOut: string | null;
  totalFeesApplied: string | null;
  loading: boolean;
  error: string | null;
  calculateRoute: (tokenIn: string, tokenOut: string, amountIn: bigint) => Promise<boolean>;
  clearRoute: () => void;
}
```

#### Usage
```typescript
import { useSwapRoute } from "./hooks/useSwapRoute";

const {
  bestRoute,
  poolPath,
  priceImpact,
  loading,
  error,
  calculateRoute,
  clearRoute,
} = useSwapRoute();

// Calculate route
const success = await calculateRoute("XLM", "USDC", BigInt("100000000000000000000"));

// Clear state
clearRoute();
```

## Integration with App.tsx

The main App component now:
1. Uses `useSwapRoute` hook for new API calculations
2. Falls back to legacy API if needed
3. Displays new `RoutingPathDiagram` for modern responses
4. Maintains backward compatibility with existing functionality

### Key Changes
- New form inputs use BigInt precision
- Route state managed via hook
- Visual rendering via dedicated components
- Responsive layout for all screen sizes

## Tailwind CSS Setup

### Configuration Files
- `tailwind.config.js`: Theme customization and animation setup
- `postcss.config.js`: PostCSS plugin configuration
- `src/index.css`: Tailwind directives and global styles

### Color Palette
```
Slate: Primary background colors
Cyan:  Primary accent (neon glow)
Emerald: Low impact indicator
Yellow: Moderate impact indicator
Red:   High impact warning
```

### Animations
- `pulse`: Smooth opacity animation for glowing effects
- `bounce`: Vertical movement for mobile arrows
- Custom animations for warning states

## Responsive Design

### Desktop (lg breakpoint and above)
- Horizontal routing flow with left-to-right arrows
- Full-width layout with grid spacing
- Side-by-side metrics

### Tablet (md breakpoint)
- Horizontal flow with adjusted spacing
- Wrapped metrics grid

### Mobile (sm and below)
- Vertical flow with animated down arrows
- Stacked layout
- Touch-friendly spacing
- Optimized badge sizes

## Styling Features

### Neon Glow Effects
- Token badges with gradient blur backgrounds
- Hover state brightness increase
- Pulsing animations for active states

### Gradient Backgrounds
- Card backgrounds with subtle gradients
- Text gradients for titles
- Arrow gradients for directional flow

### Dark Theme Integration
- All colors inherit from CSS custom properties
- Overrides for Tailwind dark colors
- Border colors from theme variables

## Performance Considerations

### Component Optimization
- Memoization of complex calculations
- Conditional rendering for warnings
- Efficient animation triggers

### Bundle Size
- Tailwind CSS purges unused styles
- PurgeCSS removes non-used classes
- Minimal JavaScript overhead

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- CSS Grid and Flexbox support required
- CSS animations supported
- CSS custom properties supported

## Accessibility

- Semantic HTML structure
- Color contrast meets WCAG AA
- Keyboard navigation support
- Screen reader friendly labels
- Icon fallbacks with text descriptions

## Future Enhancements

### Possible Additions
1. **Route Optimization Controls**
   - Slippage tolerance slider
   - Max hops selector
   - Gas price estimation

2. **Enhanced Visualization**
   - Liquidity depth indicators
   - Fee breakdown per hop
   - Historical price data

3. **Interactive Features**
   - Click to view pool details
   - Hover for fee information
   - Trade execution button

4. **Analytics**
   - Route history tracking
   - Success rate metrics
   - Average slippage tracking

## Troubleshooting

### Component Not Rendering
- Verify Tailwind CSS is properly configured
- Check PostCSS setup
- Ensure components are imported correctly

### Styling Not Applied
- Clear Tailwind cache: `npm run build`
- Check class names don't conflict
- Verify color customization in tailwind.config.js

### Performance Issues
- Reduce animation frame rate if needed
- Check for unnecessary re-renders
- Profile with React DevTools

### API Integration Issues
- Ensure backend is running on `http://localhost:5001`
- Check network requests in DevTools
- Verify BigInt conversion logic

## File Structure

```
nova-frontend/
├── src/
│   ├── components/
│   │   ├── RoutingPathDiagram.tsx      # Main routing visualization
│   │   └── PriceImpactMetrics.tsx      # Price impact display
│   ├── hooks/
│   │   └── useSwapRoute.ts             # Route calculation hook
│   ├── App.tsx                         # Main app with new integration
│   ├── index.css                       # Tailwind + global styles
│   └── main.tsx                        # React entry point
├── tailwind.config.js                  # Tailwind configuration
├── postcss.config.js                   # PostCSS setup
├── package.json                        # Dependencies (updated)
└── vite.config.ts                      # Vite configuration
```

## Installation & Setup

### 1. Install Dependencies
```bash
cd nova-frontend
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Build for Production
```bash
npm run build
```

## API Response Format

Expected response from `/api/route`:

```json
{
  "success": true,
  "data": {
    "bestRoute": ["XLM", "USDC", "ETH"],
    "poolPath": ["POOL-001", "POOL-003"],
    "expectedAmountOut": "9850000000000000",
    "priceImpact": 0.1402,
    "totalFeesApplied": "50500000000000000"
  }
}
```

## Code Examples

### Basic Usage
```typescript
import App from "./App";

// App automatically handles routing visualization
ReactDOM.render(<App />, document.getElementById("root"));
```

### Using Components Directly
```typescript
import RoutingPathDiagram from "./components/RoutingPathDiagram";
import { PriceImpactMetrics } from "./components/PriceImpactMetrics";

function MyComponent() {
  return (
    <div>
      <RoutingPathDiagram
        bestRoute={["XLM", "USDC"]}
        poolPath={["POOL-001"]}
        priceImpact={0.07}
      />
      <PriceImpactMetrics priceImpact={0.07} />
    </div>
  );
}
```

### Using Hook
```typescript
import { useSwapRoute } from "./hooks/useSwapRoute";

function TradeForm() {
  const { bestRoute, priceImpact, calculateRoute } = useSwapRoute();

  const handleSwap = async () => {
    const success = await calculateRoute(
      "XLM",
      "USDC",
      BigInt("100000000000000000000")
    );
    if (success && bestRoute) {
      console.log("Route calculated:", bestRoute);
    }
  };

  return (
    <div>
      <button onClick={handleSwap}>Calculate Route</button>
      {bestRoute && (
        <p>Route: {bestRoute.join(" → ")}</p>
      )}
    </div>
  );
}
```

## Deployment

### Vercel
```bash
npm run build
# Deploy ./dist folder
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "run", "preview"]
```

## Support & Maintenance

For issues or feature requests:
1. Check this guide's troubleshooting section
2. Review component JSDoc comments
3. Check Tailwind CSS documentation
4. Verify backend API endpoint availability

---

**Last Updated**: 2024
**Version**: 2.0
**Status**: Production Ready
