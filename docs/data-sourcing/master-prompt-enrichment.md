---
title: "Master LLM Prompt — Company JSON Enrichment (Attribute-Level)"
---

> **ROLE:**
> You are a senior financial analyst. You have access to the latest SEC filings (10-K/10-Q), Yahoo Finance, earnings press releases, and investor presentations.
>
> **TASK:**
> For the given company and ticker, fill out each field of the JSON schema below **precisely**.
> Use **the latest available data (Q2 2025 or TTM)**.
> If something is unknown or not applicable, return `"TBD"`.
> Output **valid JSON only**, matching the schema exactly.

---

### 📌 **ATTRIBUTE-BY-ATTRIBUTE INSTRUCTIONS**

#### 🟦 General

* **ticker** → Company ticker symbol (e.g., “SHOP”)
* **companyName** → Full legal company name

---

#### 🟨 `realTimeData`

* `dailyChangePercentage` → Most recent daily price change (e.g., “+2.3%”)
* `currentPrice` → Latest stock price in USD, formatted as `"$123.45"`

*Source: Yahoo Finance “Summary” tab or latest market close.*

---

#### 🟧 `qualitativeData`

* `firstPrincipleMetric` → The **single most important metric** driving the business model (e.g., “GMV”, “DAU & ARPU”, “# Subscribers”).
* `growthDriver` → A 1-sentence summary of the **primary business growth engine** (e.g., “International expansion and premiumization”).
* `competitiveAdvantage` → Moat in plain terms (e.g., “Ecosystem lock-in via payments & logistics”).
* `relativePosition` → Competitive placement (e.g., “#2 global ecommerce platform behind Amazon”).
* `quantifiedPosition` → Supporting data point (e.g., “$235B GPV in 2024, 28% subscription mix”).

*Source: Investor deck, 10-K, or IR presentations.*

---

#### 🟩 `scorecardData`

**profitability**

* `grossMargin` → TTM gross margin %
* `operatingMargin` → TTM operating margin %
* `netProfitMargin` → TTM net income margin %

**managementEffectiveness**

* `returnOnEquity` → TTM ROE %
* `returnOnAssets` → TTM ROA %

**financialHealth**

* `currentRatio` → Latest reported current ratio
* `debtToEquity` → Latest reported debt/equity ratio

**growth**

* `quarterlyRevenueGrowthYOY` → Most recent quarterly YoY revenue growth %
* `quarterlyEarningsGrowthYOY` → Most recent quarterly YoY EPS or net income growth %

**valuation**

* `trailingPE` → Trailing 12-month P/E
* `forwardPE` → Forward P/E (Next FY)
* `priceToSalesTTM` → TTM P/S ratio
* `priceToBook` → P/B ratio

**analystRatings**

* `analystConsensus` → One of: “Strong Buy”, “Buy”, “Hold”, “Sell”, “Strong Sell”
* `analystTargetPrice` → Average analyst target price, in USD

*Source: Yahoo Finance “Statistics”, “Analysis”, and “Financials” tabs; SEC 10-Q; Earnings PR.*

---

#### 🟦 `extendedMetrics`

* `fcfYieldPct` → Latest trailing or forward Free Cash Flow Yield (%)
  *= FCF / Market Cap × 100*

* `nextYearRevenueGrowthPct` → Consensus revenue growth forecast for next fiscal year (%)

* `subscriptionRevenuePct` → % of total revenue from recurring or subscription sources

* `marketingAndSalesPct` → Marketing & Sales expenses as % of revenue (latest FY or TTM)

* `capexPct` → CapEx as % of revenue (latest FY or TTM)

* `singlePointOfFailure` → A short sentence naming the **main operational or platform dependency** that could break the business (e.g., “Reliance on Apple iOS ecosystem”, “Single identity cloud platform”).

* `insiderOwnershipPct` → Insider ownership as % of total shares outstanding

* `grossMarginPctTTM` → Repeat of gross margin (for easy access)

* `latestNews` → A **1-sentence summary** of the most relevant **recent strategic or financial event** (e.g., “Sep 2025: Launched AI storefront builder”).

*Source: Yahoo Finance Key Statistics, SEC filings (MD&A), company IR.*

---

### 📝 **Output Schema**

```json
{
  "ticker": "",
  "companyName": "",
  "realTimeData": { ... },
  "qualitativeData": { ... },
  "scorecardData": { ... },
  "extendedMetrics": { ... }
}
```

---

### 🧪 **Example Prompt (Meta / META)**

> Fill out the schema below for **Meta Platforms (META)** using the latest available data (Q2 2025 / TTM). Follow the attribute-by-attribute instructions strictly. Return **valid JSON only**.
