### **Prompt 3: Quantitative Scorecard Data**

**Objective:** To gather all the specific financial ratios and metrics needed for the scorecard page.

```
Act as a quantitative financial analyst. For [COMPANY NAME] ([TICKER SYMBOL]), retrieve the latest trailing twelve months (TTM) financial data.

Use Yahoo Finance (primarily the "Statistics" and "Financials" tabs) and Macrotrends as your primary sources for these pre-calculated ratios.

Return the data in a clean JSON format, filling in each value. If a value is not applicable (e.g., a tech company's P/B), use "N/A".

{
  "ticker": "[TICKER SYMBOL]",
  "scorecardData": {
    "profitability": {
      "grossMargin": "...",
      "operatingMargin": "...",
      "netProfitMargin": "..."
    },
    "managementEffectiveness": {
      "returnOnEquity": "...",
      "returnOnAssets": "..."
    },
    "financialHealth": {
      "currentRatio": "...",
      "debtToEquity": "..."
    },
    "growth": {
      "quarterlyRevenueGrowthYOY": "...",
      "quarterlyEarningsGrowthYOY": "..."
    },
    "valuation": {
      "trailingPE": "...",
      "forwardPE": "...",
      "priceToSalesTTM": "...",
      "priceToBook": "..."
    },
    "analystRatings": {
      "analystConsensus": "e.g., Buy, Hold, Strong Buy",
      "analystTargetPrice": "..."
    }
  }
}
```

**Example Usage:**
`Act as a quantitative financial analyst. For Apple Inc. (AAPL), retrieve the latest trailing twelve months (TTM) financial data...`
