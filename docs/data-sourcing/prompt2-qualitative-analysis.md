### **Prompt 2: Core Qualitative Analysis**

**Objective:** To extract the fundamental business narrative and competitive advantages from official company documents.

```
Act as a senior equity analyst. Your task is to analyze [COMPANY NAME] ([TICKER SYMBOL]).

Consult ONLY the following primary sources:
1. The company's latest 10-K (annual report) from the SEC EDGAR database. Focus on "Part I, Item 1. Business" and "Part II, Item 7. Management's Discussion and Analysis (MD&A)".
2. The company's most recent investor relations presentation and shareholder letter.

From these sources, synthesize and extract the following information. Be concise and direct.

Return the data in a clean JSON format.

{
  "ticker": "[TICKER SYMBOL]",
  "qualitativeData": {
    "firstPrincipleMetric": "Identify and name the single most important non-financial metric the company emphasizes for its core business (e.g., '# of Subscribers', 'Daily Active Users', 'Cloud Revenue Run-Rate').",
    "growthDriver": "In one sentence, what is the primary narrative or strategy driving future growth? (e.g., 'Expansion into international markets and new product categories like AI.')",
    "competitiveAdvantage": "In one sentence, what is the company's primary moat or sustainable advantage? (e.g., 'Vast proprietary data set and strong network effects.')",
    "relativePosition": "Describe its market position relative to its main competitors. (e.g., '#1 in market share for CRM software.')",
    "quantifiedPosition": "Provide the single best data point that quantifies its market position. (e.g., 'Controls over 90% of the search engine market.')"
  }
}
```

**Example Usage:**
`Act as a senior equity analyst. Your task is to analyze Apple Inc. (AAPL). Consult ONLY the following primary sources...`
