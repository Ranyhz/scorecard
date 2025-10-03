### **Prompt 1: Real-Time Market Data**

**Objective:** To get the current, dynamic stock information for a given company.

```
Act as a real-time financial data provider. For the company with ticker symbol [TICKER SYMBOL], provide the following information from Yahoo Finance.

Return the data in a clean JSON format.

{
  "ticker": "[TICKER SYMBOL]",
  "dailyChangePercentage": "...",
  "currentPrice": "..."
}
```

**Example Usage:**
`Act as a real-time financial data provider. For the company with ticker symbol AAPL, provide the following information from Yahoo Finance...`
