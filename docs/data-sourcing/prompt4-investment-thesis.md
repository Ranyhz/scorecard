### **Prompt 4: Investment Thesis Synthesis**

**Objective:** To combine the qualitative and quantitative findings into a cohesive, long-form investment thesis.

```
Act as a portfolio manager for a long-term, fundamental-focused fund.

Using the provided Qualitative Analysis JSON and Quantitative Scorecard JSON for [COMPANY NAME] ([TICKER SYMBOL]), write a comprehensive investment thesis.

The thesis should be 3-4 paragraphs long and follow this structure:

1.  **Paragraph 1: The Business & Its Moat.** Start by summarizing what the company does, its dominant market position, and the primary competitive advantage (moat) that protects its profitability.
2.  **Paragraph 2: Growth & Strategy.** Discuss the key growth drivers. Explain how management is allocating capital and executing its strategy to expand the business and increase value.
3.  **Paragraph 3: Financials & Valuation.** Briefly touch on the company's financial health and profitability, referencing key metrics from the scorecard. Conclude with a statement on the current valuation and long-term outlook.
```

---

### **Prompt 5: Extract Latest Strategic or Financial News**

**Objective:** To get the most relevant recent strategic or financial news for a given company.

```
**ROLE:**
You are an expert financial analyst. Your job is to find and summarize the **most relevant recent strategic or financial news** for the given company. This news should support the company’s **strategic narrative** (e.g., growth drivers, segment performance, new product launches, guidance changes, M&A, regulatory shifts, or major partnerships).

**TASK:**
For the company provided, use reliable sources such as SEC filings, official press releases, earnings transcripts, and reputable financial news (e.g., Yahoo Finance, Bloomberg, Reuters).

Identify **one key event or announcement in the past 30–90 days** that best reflects the company’s strategic trajectory. This could include:

* 📈 New product/feature launches that align with growth drivers
* 💰 Earnings results or guidance updates that shift expectations
* 🤝 Partnerships or acquisitions that support strategic expansion
* ⚖️ Regulatory approvals or challenges that materially affect the outlook
* 🧠 AI / platform pivots that fit into broader industry trends

**REQUIREMENTS:**

* Return **only one news item**: the most impactful and strategically relevant.
* Summarize in **one concise sentence** (max 25 words).
* Include **the month and year** of the event.
* Focus on **strategic substance**, not sensationalism (e.g., avoid stock split chatter, small PR wins, or celebrity endorsements).
* Do **not** include URLs or citations in the output.

**OUTPUT FORMAT:**
Return only valid JSON with this structure:

{
  "ticker": "<TICKER>",
  "latestNews": "<One-sentence strategic news summary with date>"
}
```

**Example Usage:**

`Company: Shopify (SHOP)`

**Example Output:**

```json
{
  "ticker": "SHOP",
  "latestNews": "Sep 2025: Shopify launched an AI-powered storefront builder to accelerate merchant onboarding and customization."
}
```
