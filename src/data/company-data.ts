import type { Company } from '@/lib/types';

const rawCompanyData = [ { "company": "Hims", "businessLines": [ { "name": "Subscribers", "secSegment": "Single segment", "keyMetrics": "# Subs", "isFirstPrinciple": true, "growthDriver": "Scale flywheel", "useCaseSolved": "Affordable telehealth", "advantage": "Brand trust + integrated pharmacy", "relativePosition": "#1 in U.S. DTC telehealth", "quantifiedPosition": "1.7M+ subscribers (Q2’25)" }, { "name": "ARPU", "secSegment": "Single", "keyMetrics": "$/sub", "isFirstPrinciple": true, "growthDriver": "Premiumization", "useCaseSolved": "Personalized care", "advantage": "Expanding GLP-1, mental health", "relativePosition": "Top 2 vs. Ro", "quantifiedPosition": "ARPU ~$55/mo (2025)" }, { "name": "CAC", "secSegment": "Single", "keyMetrics": "$ CAC", "isFirstPrinciple": false, "growthDriver": "Scale lowers CAC", "useCaseSolved": "Customer acquisition", "advantage": "Viral loops, brand ads", "relativePosition": "Lower than Ro", "quantifiedPosition": "~$130 CAC (2025 est.)" } ] }, { "company": "Amazon", "businessLines": [ { "name": "AWS", "secSegment": "AWS", "keyMetrics": "Rev, OP margin", "isFirstPrinciple": true, "growthDriver": "Profit engine", "useCaseSolved": "AI workloads", "advantage": "Cloud hosting", "relativePosition": "Custom chips (Trainium)", "quantifiedPosition": "#1 Cloud, 32% market share, $105B run-rate (2024)" }, { "name": "3P Seller Services", "secSegment": "Retail", "keyMetrics": "Take-rate", "isFirstPrinciple": true, "growthDriver": "Marketplace", "useCaseSolved": "SMB enablement", "advantage": "Ecosystem density", "relativePosition": "#1 marketplace", "quantifiedPosition": "60%+ of Amazon GMV is 3P (2024)" }, { "name": "Advertising", "secSegment": "Retail", "keyMetrics": "Ad revenue", "isFirstPrinciple": false, "growthDriver": "High-margin", "useCaseSolved": "Ads on Amazon", "advantage": "Purchase-intent surface", "relativePosition": "#3 after GOOG, META", "quantifiedPosition": "$47B ad revenue (2024)" }, { "name": "Subscription (Prime)", "secSegment": "Retail", "keyMetrics": "Subs, ARPU", "isFirstPrinciple": true, "growthDriver": "Lock-in", "useCaseSolved": "Prime ecosystem", "advantage": "Logistics + video bundle", "relativePosition": "#1 membership", "quantifiedPosition": "200M+ global subs (2024)" } ] }, { "company": "Alphabet (GOOG)", "businessLines": [ { "name": "Google Search", "secSegment": "Services", "keyMetrics": "Ad rev", "isFirstPrinciple": true, "growthDriver": "AI ads", "useCaseSolved": "Find info", "advantage": "Search intent data", "relativePosition": "#1 search", "quantifiedPosition": "90%+ search share, $175B ads (2024)" }, { "name": "YouTube Ads", "secSegment": "Services", "keyMetrics": "RPM, watch time", "isFirstPrinciple": false, "growthDriver": "Video ads", "useCaseSolved": "Entertainment, creators", "advantage": "Scale, Shorts", "relativePosition": "#2 video ads", "quantifiedPosition": "$9B quarterly ads (Q2’24)" }, { "name": "Google Cloud", "secSegment": "Cloud", "keyMetrics": "Rev, OP margin", "isFirstPrinciple": true, "growthDriver": "Growth", "useCaseSolved": "AI workloads", "advantage": "Cloud infra", "relativePosition": "Anthos + AI infra", "quantifiedPosition": "#3 cloud, 11% share, $36B rev (2024)" } ] }, { "company": "e.l.f. Beauty (ELF)", "businessLines": [ { "name": "U.S. Sales", "secSegment": "Single", "keyMetrics": "Rev", "isFirstPrinciple": true, "growthDriver": "Velocity", "useCaseSolved": "Affordable beauty", "advantage": "Low-price disruptor", "relativePosition": "#3 mass beauty", "quantifiedPosition": "~10% U.S. mass beauty share (2024)" }, { "name": "Beauty Squad (e-com)", "secSegment": "Single", "keyMetrics": "DTC, loyalty", "isFirstPrinciple": false, "growthDriver": "Loyalty flywheel", "useCaseSolved": "Community", "advantage": "Digital-first, data", "relativePosition": "#1 indie beauty", "quantifiedPosition": "5M+ members (2024)" } ] }, { "company": "Shopify (SHOP)", "businessLines": [ { "name": "Merchant Solutions", "secSegment": "Single", "keyMetrics": "GPV, take rate", "isFirstPrinciple": true, "growthDriver": "Payments/logistics", "useCaseSolved": "End-to-end stack", "advantage": "Payments + fulfillment", "relativePosition": "#2 after PayPal", "quantifiedPosition": "$235B GPV (2024)" }, { "name": "Subscription Solutions", "secSegment": "Single", "keyMetrics": "MRR, ARPU", "isFirstPrinciple": true, "growthDriver": "Recurring", "useCaseSolved": "SMB onboarding", "advantage": "Easy store creation", "relativePosition": "#1 SMB infra", "quantifiedPosition": "2.1M merchants (2024)" } ] }, { "company": "Booking (BKNG)", "businessLines": [ { "name": "Merchant + Agency", "secSegment": "Single", "keyMetrics": "GBV, take rate", "isFirstPrinciple": true, "growthDriver": "Direct margin", "useCaseSolved": "Travel booking", "advantage": "Global supply depth", "relativePosition": "#1 OTA", "quantifiedPosition": "$150B GBV (2024)" } ] }, { "company": "Zeta (ZETA)", "businessLines": [ { "name": "Scaled Clients", "secSegment": "Single", "keyMetrics": "# clients", "isFirstPrinciple": true, "growthDriver": "Land/expand", "useCaseSolved": "Marketing ROI", "advantage": "Proprietary AI data", "relativePosition": "Niche vs. CRM giants", "quantifiedPosition": "~500 scaled clients (2024)" }, { "name": "ARPU", "secSegment": "Single", "keyMetrics": "User ARPU", "isFirstPrinciple": false, "growthDriver": "Yield", "useCaseSolved": "Higher per-user spend", "advantage": "Data advantage", "relativePosition": "Smaller vs. Adobe", "quantifiedPosition": "~$80K ARPU/client (2024 est.)" } ] }, { "company": "Salesforce (CRM)", "businessLines": [ { "name": "Sales Cloud", "secSegment": "Single", "keyMetrics": "Rev", "isFirstPrinciple": true, "growthDriver": "Sales automation", "useCaseSolved": "Close deals", "advantage": "Category leader", "relativePosition": "#1 CRM", "quantifiedPosition": "~23% CRM market share, $34B rev (2024)" }, { "name": "Service Cloud", "secSegment": "Single", "keyMetrics": "Rev", "isFirstPrinciple": false, "growthDriver": "CX automation", "useCaseSolved": "Support efficiency", "advantage": "AI-driven", "relativePosition": "#1 service software", "quantifiedPosition": "~20%+ share, $9B rev (2024)" } ] }, { "company": "PayPal (PYPL)", "businessLines": [ { "name": "Checkout / Wallet", "secSegment": "Single", "keyMetrics": "TPV, take rate", "isFirstPrinciple": true, "growthDriver": "Network ubiquity", "useCaseSolved": "Seamless checkout", "advantage": "Brand trust", "relativePosition": "#2 checkout", "quantifiedPosition": "$1.5T TPV (2024)" }, { "name": "Braintree", "secSegment": "Single", "keyMetrics": "TPV", "isFirstPrinciple": false, "growthDriver": "Enterprise", "useCaseSolved": "Merchants", "advantage": "Enterprise gateway", "relativePosition": "#2 after Stripe", "quantifiedPosition": "$700B TPV (2024)" } ] }, { "company": "Okta (OKTA)", "businessLines": [ { "name": "Identity Cloud", "secSegment": "Single", "keyMetrics": "DBNRR, RPO", "isFirstPrinciple": true, "growthDriver": "Land/expand", "useCaseSolved": "Secure identity", "advantage": "Ecosystem breadth", "relativePosition": "#1 pure-play identity", "quantifiedPosition": "15K+ customers, 115% DBNRR (2024)" } ] } ];

const tickers: { [key: string]: string } = {
    "Hims": "HIMS",
    "Amazon": "AMZN",
    "Alphabet (GOOG)": "GOOGL",
    "e.l.f. Beauty (ELF)": "ELF",
    "Shopify (SHOP)": "SHOP",
    "Booking (BKNG)": "BKNG",
    "Zeta (ZETA)": "ZETA",
    "Salesforce (CRM)": "CRM",
    "PayPal (PYPL)": "PYPL",
    "Okta (OKTA)": "OKTA",
};

const dailyChanges = [0.025, -0.018, 0.005, 0.031, -0.022, 0.011, -0.009, 0.002, -0.015, 0.028];
const portfolioWeights = [0.1, 0.15, 0.12, 0.08, 0.11, 0.09, 0.07, 0.13, 0.08, 0.07];

const sampleScorecard = {
    "HIMS": {
      overallScore: 4.15,
      quickBlurb: "Strong subscriber growth and expanding ARPU through new services create a powerful direct-to-consumer flywheel.",
      categories: [
        { name: "Profitability", metrics: [ { metric: "Gross Margin", value: "78%", score: "Very Good" }, { metric: "Net Margin", value: "2%", score: "Average" } ] },
        { name: "Growth", metrics: [ { metric: "Revenue Growth (YoY)", value: "45%", score: "Very Good" }, { metric: "Subscriber Growth", value: "40%", score: "Very Good" } ] },
        { name: "Valuation", metrics: [ { metric: "P/S Ratio", value: "5.5x", score: "Bad" } ] }
      ]
    },
    "AMZN": {
      overallScore: 4.5,
      quickBlurb: "Dominated by the high-margin AWS profit engine, with retail and advertising providing massive scale and lock-in.",
      categories: [
        { name: "Profitability", metrics: [ { metric: "AWS Op. Margin", value: "30%", score: "Very Good" }, { metric: "ROE", value: "18%", score: "Good" } ] },
        { name: "Growth", metrics: [ { metric: "AWS Growth", value: "17%", score: "Good" }, { metric: "Ad Growth", value: "25%", score: "Very Good" } ] },
        { name: "Valuation", metrics: [ { metric: "P/E Ratio", value: "52x", score: "Bad" } ] }
      ]
    },
     "GOOGL": {
      overallScore: 4.03,
      quickBlurb: "Search monopoly funds growth in AI and Cloud, but faces competitive and regulatory headwinds.",
      categories: [
        { name: "Profitability", metrics: [{ metric: "Operating Margin", value: "28%", score: "Very Good" }, { metric: "ROIC", value: "25%", score: "Very Good" }] },
        { name: "Growth", metrics: [{ metric: "Cloud Revenue Growth", value: "26%", score: "Very Good" }, { metric: "Search Revenue Growth", value: "11%", score: "Good" }] },
        { name: "Valuation", metrics: [{ metric: "P/E Ratio", value: "27x", score: "Average" }, { metric: "Free Cash Flow Yield", value: "3.5%", score: "Good" }] },
        { name: "Financial Health", metrics: [{ metric: "Debt to Equity", value: "0.08", score: "Very Good" }] }
      ]
    },
    "ELF": {
      overallScore: 3.8,
      quickBlurb: "Disruptive low-price strategy is rapidly capturing market share, creating a Gen-Z favorite brand.",
      categories: [
        { name: "Profitability", metrics: [{ metric: "Gross Margin", value: "71%", score: "Very Good" }]},
        { name: "Growth", metrics: [{ metric: "Revenue Growth (YoY)", value: "76%", score: "Very Good" }]},
        { name: "Valuation", metrics: [{ metric: "P/S Ratio", value: "9.0x", score: "Very Bad" }]},
      ]
    },
    "SHOP": {
      overallScore: 3.5,
      quickBlurb: "Essential SMB infrastructure provider, but facing slowing growth and margin pressures post-pandemic.",
      categories: [
        { name: "Profitability", metrics: [{ metric: "Gross Margin", value: "48%", score: "Average" }]},
        { name: "Growth", metrics: [{ metric: "MRR Growth", value: "15%", score: "Average" }]},
        { name: "Valuation", metrics: [{ metric: "P/S Ratio", value: "12x", score: "Very Bad" }]},
      ]
    },
    "BKNG": {
      overallScore: 4.2,
      quickBlurb: "Global travel leader with immense scale and network effects, generating strong free cash flow.",
      categories: [
        { name: "Profitability", metrics: [{ metric: "Net Margin", value: "25%", score: "Very Good" }]},
        { name: "Growth", metrics: [{ metric: "GBV Growth", value: "10%", score: "Average" }]},
        { name: "Valuation", metrics: [{ metric: "P/E Ratio", value: "20x", score: "Good" }]},
      ]
    },
    "ZETA": {
      overallScore: 3.9,
      quickBlurb: "Niche marketing AI platform with strong data advantage, showing impressive client ARPU growth.",
      categories: [
        { name: "Profitability", metrics: [{ metric: "Adj. EBITDA Margin", value: "18%", score: "Good" }]},
        { name: "Growth", metrics: [{ metric: "Revenue Growth", value: "24%", score: "Very Good" }]},
        { name: "Valuation", metrics: [{ metric: "EV/Sales", value: "4.5x", score: "Bad" }]},
      ]
    },
    "CRM": {
      overallScore: 3.7,
      quickBlurb: "Dominant CRM leader facing slowing growth and pressure for operational efficiency from investors.",
      categories: [
        { name: "Profitability", metrics: [{ metric: "Non-GAAP Op. Margin", value: "31%", score: "Very Good" }]},
        { name: "Growth", metrics: [{ metric: "Revenue Growth", value: "11%", score: "Average" }]},
        { name: "Valuation", metrics: [{ metric: "P/FCF", value: "25x", score: "Bad" }]},
      ]
    },
    "PYPL": {
      overallScore: 2.5,
      quickBlurb: "Struggling with brand relevance and competitive pressure, despite massive scale and brand trust.",
       categories: [
        { name: "Profitability", metrics: [{ metric: "Transaction Margin", value: "45%", score: "Good" }]},
        { name: "Growth", metrics: [{ metric: "TPV Growth", value: "8%", score: "Bad" }]},
        { name: "Valuation", metrics: [{ metric: "P/E Ratio", value: "15x", score: "Very Good" }]},
      ]
    },
    "OKTA": {
      overallScore: 3.2,
      quickBlurb: "Identity leader, but security breaches and increased competition have impacted growth and trust.",
       categories: [
        { name: "Profitability", metrics: [{ metric: "Subscription Margin", value: "82%", score: "Very Good" }]},
        { name: "Growth", metrics: [{ metric: "DBNRR", value: "111%", score: "Good" }]},
        { name: "Valuation", metrics: [{ metric: "EV/Sales", value: "6x", score: "Bad" }]},
      ]
    }
}

const sampleThesis = {
    "HIMS": "Hims is poised to become the dominant digital health platform for a new generation. Its brand-first approach creates a trusted relationship with consumers, which, combined with an integrated pharmacy and expanding service lines (mental health, GLP-1), creates a powerful, high-margin subscription flywheel. The key is scaling subscribers while maintaining a reasonable CAC, which they've proven adept at so far.",
    "AMZN": "Amazon's investment case rests on the immense profitability and growth of AWS, which funds its lower-margin, high-volume retail empire. The retail business, in turn, provides the surface area for the rapidly growing, high-margin advertising business. This symbiotic relationship, coupled with the Prime ecosystem's lock-in, creates an unassailable moat. The biggest risk is regulatory, but the biggest opportunity is continued AWS dominance in the age of AI.",
    "GOOGL": "Google's Search monopoly remains one of the best businesses in the world, a cash-gushing machine that funds all other ventures. While Cloud is a strong #3, the main story is Search's transition to an AI-native world. Can they defend their moat against new interfaces (voice, agents) and maintain ad margins? Their data advantage is immense. YouTube provides a second, powerful growth engine. Valuation is reasonable for a company of this quality.",
    "ELF": "e.l.f. Beauty is the Zara of cosmetics. By offering on-trend, quality products at disruptively low prices, they are rapidly taking share from legacy brands. Their digital-first, community-led marketing creates a viral loop that is highly efficient. The thesis is simple: continued market share gains in the U.S. and successful international expansion. The valuation is the primary risk, as it prices in years of flawless execution.",
    "SHOP": "Shopify is the essential backbone for modern, independent e-commerce. Their easy-to-use platform and growing suite of merchant solutions (payments, logistics) create a sticky ecosystem. The bet is on the continued growth of entrepreneurship and the creator economy. While growth has slowed from pandemic highs, the long-term trend of retail shifting online and merchants desiring brand independence remains firmly intact.",
    "BKNG": "Booking is the king of online travel. Their unmatched global scale and supply create a powerful network effect that is difficult to replicate. The business is a cash-generating machine with high margins. The thesis is a bet on the continued growth of global travel and Booking's ability to maintain its lead against competitors and direct booking trends. The move to a more integrated trip experience is the next frontier.",
    "ZETA": "Zeta is a niche player in the massive marketing tech landscape, but its proprietary data and AI-driven platform give it a distinct advantage. The investment thesis is a classic land-and-expand model: acquire enterprise clients and dramatically increase their spend over time (ARPU growth). They are proving this out. The risk is being outmuscled by giants like Adobe and Salesforce, but their focus on ROI gives them a compelling sales pitch.",
    "CRM": "Salesforce is the entrenched leader in enterprise cloud software. While its core Sales Cloud is maturing, the company has successfully expanded into a multi-cloud behemoth. The thesis is now one of a slow-and-steady compounder, focused on driving profitability and integrating its vast acquisitions (Slack, Mulesoft). The path to growth lies in selling more clouds to its massive installed base and leveraging its data with AI (Einstein).",
    "PYPL": "PayPal is a turnaround story. The core brand has lost its luster with consumers and is facing intense competition from all sides (Apple Pay, Stripe, etc.). However, it still possesses immense scale, brand trust, and a two-sided network. The thesis hinges on new management's ability to execute a product-led revival, making checkout faster and more relevant, while leveraging Braintree in the enterprise space. It's a value play with high execution risk.",
    "OKTA": "Okta is the leading independent identity platform, a critical layer in the modern cloud stack. The thesis is based on the growing importance of secure, seamless access in a zero-trust world. While recent security incidents and competition from Microsoft have created headwinds, their extensive ecosystem of integrations remains a key moat. The path forward is rebuilding trust and continuing to land large enterprise customers who value a neutral, best-of-breed provider."
};

export const companies: Company[] = rawCompanyData.map((data, index) => {
    const ticker = tickers[data.company];
    return {
        id: ticker.toLowerCase(),
        ticker: ticker,
        companyName: data.company,
        logoId: `logo-${ticker.toLowerCase().split(' ')[0].replace('(', '').replace(')', '')}`,
        businessLines: data.businessLines,
        portfolioWeight: portfolioWeights[index],
        dailyChange: dailyChanges[index],
        investmentThesis: sampleThesis[ticker as keyof typeof sampleThesis] || "No thesis available.",
        scorecardData: sampleScorecard[ticker as keyof typeof sampleScorecard] || { overallScore: 0, quickBlurb: '', categories: [] },
    };
});

export const getCompanyById = (id: string) => {
    return companies.find(c => c.id === id);
}

export const getFirstPrincipleMetric = (company: Company) => {
    const firstPrincipleLine = company.businessLines.find(bl => bl.isFirstPrinciple);
    return firstPrincipleLine ? firstPrincipleLine.quantifiedPosition : "N/A";
}
