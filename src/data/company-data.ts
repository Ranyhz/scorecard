
import type { Company } from '@/lib/types';
import rawCompanyData from './companies.json';

const tickers: { [key: string]: string } = {
    "Hims & Hers Health, Inc.": "HIMS",
    "Amazon.com, Inc.": "AMZN",
    "Alphabet Inc.": "GOOGL",
    "e.l.f. Beauty, Inc.": "ELF",
    "Shopify Inc.": "SHOP",
    "Booking Holdings": "BKNG",
    "Zeta Global": "ZETA",
    "Salesforce Inc.": "CRM",
    "PayPal (PYPL)": "PYPL",
    "Okta, Inc.": "OKTA",
    "Meta Platforms, Inc.": "META",
    "Celsius Holdings, Inc.": "CELH",
    "Intuit Inc.": "INTU",
    "S&P Global Inc.": "SPGI",
    "Adobe Inc.": "ADBE",
    "Uber Technologies": "UBER",
    "ServiceNow, Inc.": "NOW",
    "MongoDB, Inc.": "MDB",
    "monday.com Ltd.": "MNDY",
    "AppLovin Corp.": "APP",
    "Sea Limited": "SE",
    "Nu Holdings": "NU",
    "Oddity Tech": "ODD",
    "Fortinet, Inc.": "FTNT",
    "Oscar Health": "OSCR",
    "Braze, Inc.": "BRZE",
    "Equifax Inc.": "EFX",
    "Axon Enterprise": "AXON",
    "Duolingo, Inc.": "DUOL",
    "Shift4 Payments": "FOUR",
    "Snap Inc.": "SNAP",
    "Spotify Tech.": "SPOT",
    "MSCI Inc.": "MSCI",
    "GitLab Inc.": "GTLB",
    "Datadog, Inc.": "DDOG",
    "Toast, Inc.": "TOST",
    "Life360, Inc.": "LIF",
    "CrowdStrike Holdings": "CRWD",
    "Palantir Technologies": "PLTR",
    "DoorDash, Inc.": "DASH",
    "ASML Holding N.V.": "ASML",
    "Fair Isaac Corporation": "FICO"
};

const dailyChanges = [0.025, -0.018, 0.005, 0.031, -0.022, 0.011, -0.009, 0.002, -0.015, 0.028, 0.01, -0.005, 0.012, -0.008, 0.02, -0.01, 0.003, -0.001, 0.015, -0.013, 0.007, 0.01, -0.01, 0.02, -0.02, 0.005, 0.01, -0.01, 0.015, -0.005, 0.001, -0.002, 0.003, -0.004, 0.006, -0.007, 0.008, -0.009, 0.01, -0.011, 0.012, -0.013];
const portfolioWeights = [0.1, 0.15, 0.12, 0.08, 0.11, 0.09, 0.07, 0.13, 0.08, 0.07, 0.05, 0.06, 0.04, 0.07, 0.03, 0.05, 0.02, 0.03, 0.04, 0.01, 0.02, 0.03, 0.01, 0.02, 0.03, 0.01, 0.02, 0.01, 0.03, 0.02, 0.01, 0.02, 0.03, 0.01, 0.02, 0.01, 0.03, 0.02, 0.01, 0.02, 0.01, 0.03];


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
    },
    "META": {
      overallScore: 4.3,
      quickBlurb: "Advertising juggernaut using its cash flow to fund ambitious bets on the metaverse and AI.",
      categories: [
        { name: "Profitability", metrics: [{ metric: "Operating Margin", value: "34%", score: "Very Good" }, { metric: "ROIC", value: "29%", score: "Very Good" }] },
        { name: "Growth", metrics: [{ metric: "FoA Revenue Growth", value: "15%", score: "Good" }] },
        { name: "Valuation", metrics: [{ metric: "P/E Ratio", value: "25x", score: "Average" }] }
      ]
    },
    "CELH": {
      overallScore: 4.0,
      quickBlurb: "Hyper-growth energy drink brand rapidly taking share with a health-conscious image.",
      categories: [
        { name: "Profitability", metrics: [{ metric: "Gross Margin", value: "50%", score: "Good" }] },
        { name: "Growth", metrics: [{ metric: "Revenue Growth (YoY)", value: "87%", score: "Very Good" }] },
        { name: "Valuation", metrics: [{ metric: "P/S Ratio", value: "10x", score: "Very Bad" }] }
      ]
    },
    "INTU": {
      overallScore: 4.1,
      quickBlurb: "Dominant small business and tax software provider with a sticky ecosystem.",
       categories: [
        { name: "Profitability", metrics: [{ metric: "Operating Margin", value: "27%", score: "Very Good" }] },
        { name: "Growth", metrics: [{ metric: "Small Business Growth", value: "18%", score: "Good" }] },
        { name: "Valuation", metrics: [{ metric: "P/E Ratio", value: "60x", score: "Very Bad" }] }
      ]
    },
    "SPGI": {
      overallScore: 4.4,
      quickBlurb: "Mission-critical data and ratings provider with strong pricing power and high margins.",
      categories: [
        { name: "Profitability", metrics: [{ metric: "Adjusted Op. Margin", value: "45%", score: "Very Good" }] },
        { name: "Growth", metrics: [{ metric: "Revenue Growth", value: "8%", score: "Average" }] },
        { name: "Valuation", metrics: [{ metric: "P/E Ratio", value: "35x", score: "Bad" }] }
      ]
    },
    "ADBE": {
      overallScore: 4.2,
      quickBlurb: "Creative software monopoly successfully transitioning to an AI-powered future.",
      categories: [
        { name: "Profitability", metrics: [{ metric: "Operating Margin", value: "36%", score: "Very Good" }] },
        { name: "Growth", metrics: [{ metric: "Digital Media Growth", value: "12%", score: "Good" }] },
        { name: "Valuation", metrics: [{ metric: "P/E Ratio", value: "45x", score: "Bad" }] }
      ]
    },
    "UBER": {
      overallScore: 3.8,
      quickBlurb: "Ride-sharing and delivery giant finally achieving profitability and generating free cash flow.",
      categories: [
        { name: "Profitability", metrics: [{ metric: "EBITDA Margin", value: "10%", score: "Average" }] },
        { name: "Growth", metrics: [{ metric: "Gross Bookings Growth", value: "20%", score: "Good" }] },
        { name: "Valuation", metrics: [{ metric: "P/S Ratio", value: "3.5x", score: "Average" }] }
      ]
    },
    "NOW": { overallScore: 0, quickBlurb: '', categories: [] },
    "MDB": { overallScore: 0, quickBlurb: '', categories: [] },
    "MNDY": { overallScore: 0, quickBlurb: '', categories: [] },
    "APP": { overallScore: 0, quickBlurb: '', categories: [] },
    "SE": { overallScore: 0, quickBlurb: '', categories: [] },
    "NU": { overallScore: 0, quickBlurb: '', categories: [] },
    "ODD": { overallScore: 0, quickBlurb: '', categories: [] },
    "FTNT": { overallScore: 0, quickBlurb: '', categories: [] },
    "OSCR": { overallScore: 0, quickBlurb: '', categories: [] },
    "BRZE": { overallScore: 0, quickBlurb: '', categories: [] },
    "EFX": { overallScore: 0, quickBlurb: '', categories: [] },
    "AXON": { overallScore: 0, quickBlurb: '', categories: [] },
    "DUOL": { overallScore: 0, quickBlurb: '', categories: [] },
    "FOUR": { overallScore: 0, quickBlurb: '', categories: [] },
    "SNAP": { overallScore: 0, quickBlurb: '', categories: [] },
    "SPOT": { overallScore: 0, quickBlurb: '', categories: [] },
    "MSCI": { overallScore: 0, quickBlurb: '', categories: [] },
    "GTLB": { overallScore: 0, quickBlurb: '', categories: [] },
    "DDOG": { overallScore: 0, quickBlurb: '', categories: [] },
    "TOST": { overallScore: 0, quickBlurb: '', categories: [] },
    "LIF": { overallScore: 0, quickBlurb: '', categories: [] },
    "CRWD": { overallScore: 0, quickBlurb: '', categories: [] },
    "PLTR": { overallScore: 0, quickBlurb: '', categories: [] },
    "DASH": { overallScore: 0, quickBlurb: '', categories: [] },
    "ASML": { overallScore: 0, quickBlurb: '', categories: [] },
    "FICO": { overallScore: 0, quickBlurb: '', categories: [] }
}

const sampleThesis = {
    "HIMS": `Hims & Hers Health, Inc. does not have formal operating segments, instead reporting revenue through two primary channels: **Online Revenue** and **Wholesale Revenue**. Online Revenue, which accounts for the vast majority of sales, represents the company's core business model of connecting consumers with licensed healthcare professionals through its telehealth platform. This focus on a direct-to-consumer online experience is the foundational principle of its strategy.

The company's growth narrative centers on a mission to evolve from a niche telehealth service to a **comprehensive, personalized health and wellness platform**. This is a deliberate expansion beyond its initial focus on men's and women's health concerns like hair loss and erectile dysfunction. Recent initiatives, such as the launch of exclusive branded oral testosterone and other personalized treatments, illustrate a strategic push into new categories. Furthermore, the company has explicitly stated its plans for **international expansion in the latter half of 2025**, a key part of its strategy to increase access to "precision care for millions of people across the world". This pivot toward personalization and multi-condition treatment plans is designed to increase customer lifetime value and platform stickiness.

Management has provided explicit, quantitative financial guidance for the full year 2025, which serves as a key measure of its execution. In its second-quarter 2025 financial results, Hims & Hers affirmed its full-year **revenue guidance of $2.3 billion to $2.4 billion** and an **Adjusted EBITDA guidance of $295 million to $335 million**. This transparency provides a clear benchmark for investors to evaluate the company's performance. The company's emphasis on personalization and its expansion into new treatment areas are directly tied to these financial projections, as they are expected to drive top-line revenue growth and profitability. The strength of the online model provides the capital and customer base necessary to execute these strategic expansions.`,
    "AMZN": `Amazon's reportable segments are organized geographically and by service type, consisting of **North America**, **International**, and **Amazon Web Services (AWS)**. The North America and International segments together form the company’s massive retail core, while AWS represents its high-growth cloud computing business. This segmentation is a deliberate choice that highlights the distinct, high-margin nature of the AWS business while also providing a clear view of the performance of its global retail operations.

The company's strategic narrative, as outlined in CEO Andy Jassy’s 2024 shareholder letter, is rooted in a **"Why Culture" of relentless customer obsession and continuous invention**. Key growth drivers for the retail business include improving logistics to lower prices and increase delivery speed for Prime members, and continuously expanding product selection. For AWS, the growth driver is the ongoing demand for cloud infrastructure and the launch of new AI-focused services and custom silicon. These investments in AI and infrastructure are designed to enhance the customer experience and drive future growth across the entire ecosystem. The company's success is a direct result of its ability to make long-term, patient investments funded by the immense scale and cash flow of its core businesses.

No specific long-term financial targets were found in the provided materials. This is consistent with Amazon's historical practice of **prioritizing a long-term, qualitative vision over short-term quantitative guidance**. The company’s focus on its core mission and its willingness to endure short-term costs to build future-defining ventures is a cornerstone of its corporate identity. This approach requires investors to trust the company’s strategic direction and its historical track record of creating value over a multi-year horizon.`,
    "GOOGL": `Alphabet’s business is structured into three reportable segments: **Google Services**, **Google Cloud**, and **Other Bets**. Google Services, the dominant segment, is the company's core and primary driver of profit, primarily through search and YouTube advertising. Google Cloud represents the company’s enterprise-facing, high-growth engine, focused on cloud computing services. Other Bets encompasses long-term, speculative projects like Waymo, which are funded by the profitability of the core business. This structure allows Alphabet to pursue ambitious projects without jeopardizing the stability of its primary operations.

The company's growth narrative is defined by its ability to **continuously monetize its vast user base while making strategic investments in the future**. The growth in Google Services revenue, which increased 12% in 2024, is tied to the enduring power of digital advertising and search. Google Cloud revenue grew at an even faster pace of 31% year-over-year, driven by strong demand for its AI-optimized infrastructure and platform services. The company has explicitly stated its plans to continue investing heavily in technical infrastructure and AI to support its products and services, a key signal of its long-term strategic priorities. The company's segmented structure allows it to maintain a clear view of the performance of each of these engines while ensuring that the profitability of its core business can fund the long-term R&D required for innovation.

No explicit long-term financial targets were provided beyond this qualitative outlook. This is a common practice for companies with diverse revenue streams and multi-decade strategic horizons. Instead of providing specific numerical promises, the company signals its commitment to growth and innovation by outlining its investment priorities and strategic focus areas. The increase in **operating margin from 27% in 2023 to 32% in 2024**, alongside its significant AI investments, demonstrates a balance between growth and profitability that underpins its stability.`,
    "ELF": `e.l.f. Beauty, Inc. operates and reports as a **single operating segment**, a deliberate choice that communicates its value proposition as a unified brand portfolio. While the company manages multiple brands—including e.l.f. Cosmetics, e.l.f. SKIN, Naturium, and Well People—the single-segment reporting consolidates their performance, reinforcing the strategic narrative of a "house of brands".

The company's growth is driven by its ability to create accessible and high-quality beauty products and to **execute strategic acquisitions that expand its market reach**. The acquisition of Naturium and the recent $1 billion deal to acquire rhode are key examples of this strategy, demonstrating how the strength of its core business provides the capital and market presence to absorb and grow other brands. This approach allows the company to continuously enter new beauty categories and capture a wider consumer base without the overhead of segmented financial reporting.

An explicit long-term financial target was not found in the most recent materials. The company’s long-term outlook is qualitative, focusing on its ability to leverage its brand portfolio and execute on acquisitions. A previously disclosed long-term target of 8-10% net sales growth was identified in a fiscal 2021 filing, but no updated long-term guidance was found in the latest research. This is interpreted as a signal that the company is focused on successfully integrating its recent acquisitions and is managing its strategic and financial priorities with a high degree of confidence.`,
    "SHOP": `Shopify reports its business through two segments: **Subscription Solutions** and **Merchant Solutions**. The Subscription Solutions segment, which provides the platform and tools for merchants to build and manage their stores, is the foundational core of the business. The Merchant Solutions segment, which includes services like payments, shipping, and financing, is the primary driver of revenue growth, as it monetizes the activity of the merchants on the platform. This segmented structure provides a clear picture of the company's business model, which is centered on a flywheel effect: a strong subscription base leads to more merchant activity, which in turn fuels the higher-margin Merchant Solutions business.

The company's growth narrative is defined by its mission to **empower entrepreneurs and make commerce accessible to everyone**. A key strategic initiative was the divestiture of its logistics businesses, which demonstrates a pivot away from capital-intensive physical assets to a focus on its core software and payments expertise. This move is intended to streamline the business and increase profitability. Growth is also driven by expanding the platform's features, bringing more merchants of all sizes onto the platform, and increasing the penetration of its payments and other services.

No explicit long-term financial targets were found in the provided documents. However, the company's CFO noted in the Q4 2023 earnings release that the focus for 2024 is to **"build on the momentum that we achieved in 2023 and continue to deliver a strong combination of both top-line growth and profitability"**. This qualitative outlook signals a company confident in its direction but not yet ready to commit to multi-year numerical targets. The company's growth is directly related to its ability to expand its ecosystem of services, which in turn increases the value it provides to merchants and captures a greater share of their total revenue.`,
    "BKNG": `Booking Holdings does not report by formal business segments but by revenue type, specifically **Merchant, Agency, and Advertising and other revenues**. This reporting structure, however, does not diminish the strategic importance of its five primary consumer-facing brands: Booking.com, Priceline, Agoda, KAYAK, and OpenTable. The company’s approach is to emphasize the consolidated performance of its services, communicating to investors that the total value of the company is greater than the sum of its parts.

The company’s long-term vision is encapsulated in its **"Connected Trip" strategy**. This qualitative goal is about creating a seamless, personalized end-to-end travel experience for consumers, from booking flights and accommodations to managing ground transportation and activities. The strategy is to expand the platform's offerings to capture a greater share of a traveler's wallet. Key growth initiatives in support of this vision include improving the flight offering, growing the alternative accommodations market, and integrating generative AI to drive operational efficiencies and enhance the user experience.

No explicit long-term financial targets were provided. The absence of specific numbers is a reflection of the company's focus on executing a broad strategic vision in a highly competitive, global market. The long-term success of the company is dependent on its ability to successfully build this ecosystem, leveraging network effects and brand loyalty to become the primary platform for all aspects of a consumer’s travel experience. The ongoing integration of AI is crucial to making this vision a reality by providing the personalization and seamless experience necessary to retain customers.`,
    "ZETA": `Zeta Global operates and manages its business through a unified AI-powered platform called the Zeta Marketing Platform (ZMP). While its business is fundamentally a single platform, the company reports its financials on a geographic basis, with segments for the **U.S.** and **Non-U.S.** markets. The platform is built on four core pillars: a proprietary opt-in data set, a patented AI engine, omnichannel engagement, and performance optimization. This structure highlights a business model built around leveraging data and AI to deliver superior marketing outcomes for its enterprise clients.

The company's growth narrative is centered on its ability to deliver sophisticated, data-driven marketing solutions to large enterprises. The platform's unique strength lies in its extensive data set and AI capabilities, which allow it to identify consumer intent and personalize content across multiple channels. A key metric for measuring this success is **Scaled Customer ARPU (Average Revenue Per User)**, which has demonstrated double-digit growth for 11 consecutive quarters. This focus on a high-value customer base is a deliberate strategy to build a defensible, enterprise-grade business.

In a rare and valuable disclosure, Zeta provided a specific long-term financial target, a testament to management's confidence in its path to profitability. The company has a target of achieving a **free cash flow of at least $110 million by 2025**. This specific financial goal provides a clear, quantitative benchmark for investors. The company's strategic focus on its data and AI engine is directly tied to its ability to meet this target, as it is the foundation for its value proposition and ability to attract and retain high-value enterprise customers.`,
    "CRM": `Salesforce operates as a **single operating segment**, a strategic decision that reinforces its "Customer 360 Platform" narrative. By not breaking down its performance by product or cloud, the company encourages investors to view its entire suite of services—including Sales, Service, Marketing, and Commerce Clouds—as a cohesive, integrated ecosystem. This approach fosters a unified vision and is intended to increase customer stickiness and total revenue per customer.

The company's growth narrative is anchored in its vision of **AI-powered customer relationship management**. The launch of its Agentforce digital labor solution and the significant growth in its Data Cloud and AI annual recurring revenue (ARR) are key strategic initiatives that support this vision. With Data Cloud and AI ARR exceeding $1.2 billion and growing 120% year-over-year, the company has made its AI strategy a tangible and quantifiable reality.

Salesforce has provided exceptionally clear and detailed financial guidance for the full year 2026. This level of transparency is a powerful signal to the market. The guidance includes a **revenue range of $41.1 billion to $41.3 billion**, a non-GAAP operating margin target of 34.1%, and an operating cash flow growth target of 12-13%. This detailed, forward-looking roadmap demonstrates management’s confidence in its ability to deliver both top-line growth and margin expansion, providing investors with a robust framework for accountability.`,
    "PYPL": `PayPal reports its business through two segments: **Consumer** and **Merchant**. The Consumer segment focuses on peer-to-person (P2P) payments through products like Venmo and Xoom, while the Merchant segment provides payment processing, loans, and other services to businesses. This segmentation provides a clear view of the company's dual-sided business model, which aims to serve both individual users and the businesses they transact with.

The company's growth narrative is centered on a strategy of **driving profitable growth and increasing engagement** within its existing user base. As a mature company, the focus is on increasing transactions per active account and Total Payment Volume (TPV), rather than a strategy of growth-at-all-costs. The company has announced a new $15 billion stock repurchase program, a clear signal of its commitment to returning capital to shareholders and a sign of a shift toward maximizing per-share value.

PayPal has provided specific financial guidance for the full year 2025, which includes a **non-GAAP EPS target of $4.95 to $5.10**. This focus on EPS guidance, rather than top-line revenue growth, is a key indicator of a company in a mature phase of its lifecycle. It prioritizes profitability and efficiency over aggressive market expansion. The company's success depends on its ability to maintain its dominant position in the digital payments space while effectively monetizing its massive user base through its ecosystem of services.`,
    "OKTA": `Okta is the leading independent identity platform, a critical layer in the modern cloud stack. The thesis is based on the growing importance of secure, seamless access in a zero-trust world. While recent security incidents and competition from Microsoft have created headwinds, their extensive ecosystem of integrations remains a key moat. The path forward is rebuilding trust and continuing to land large enterprise customers who value a neutral, best-of-breed provider.`,
    "META": `Meta Platforms reports its business through two distinct segments: **Family of Apps (FoA)** and **Reality Labs (RL)**. The FoA segment, which includes Facebook, Instagram, Messenger, and WhatsApp, is the company's core and primary revenue generator, operating largely on an AI-powered advertising model. In contrast, the Reality Labs segment, encompassing hardware products like Meta Quest and the Ray-Ban Meta AI glasses, is positioned as a long-term strategic investment in immersive technologies. This dual structure separates the company's highly profitable core business from its forward-looking, capital-intensive projects.

The growth narrative for Meta is a story of **leveraging a highly successful core to fund a visionary future**. The FoA segment's performance is driven by its ability to increase user engagement and ad impressions, which grew 11% year-over-year in 2024, particularly in the Asia-Pacific and Rest of World regions. This advertising revenue enables the company to make significant investments in AI and the metaverse. Reality Labs, while a significant source of operational loss at $17.7 billion in 2024, is central to management's vision of the future of human connection. A substantial portion of Meta’s planned **capital expenditures of $60 billion to $65 billion for 2025** is allocated to supporting these generative AI and core business efforts, reinforcing the centrality of AI in its long-term strategy.

No long-term numerical targets were provided beyond the 2025 capital expenditure guidance. This approach to communication is a strategic choice by management. Instead of providing quantitative metrics for a highly speculative and nascent market, the company communicates a **broad, mission-driven vision**. This allows it to make massive, multi-year investments without being held to a near-term profitability timeline, a luxury afforded by the profitability of its core advertising business.`,
    "CELH": `Celsius Holdings reports its business geographically, with two segments: **North America** and **International**. The North America segment is overwhelmingly the company's core, accounting for approximately 96.7% of its total revenue in the second quarter of 2025. This regional concentration highlights the company's focus on dominating the U.S. market before a broader international expansion.

The company's growth strategy is summarized by the qualitative, but powerful, mantra of **"more people, more places, more often"**. The core driver of this strategy is operational excellence, with a focus on attracting new consumers, expanding product availability, and increasing consumption frequency. The company’s growth in North America has been accelerated by its strategic partnership with PepsiCo, which significantly enhances its distribution footprint. Furthermore, the recent acquisition of the Alani Nu brand contributed substantially to second-quarter 2025 revenue, demonstrating a strategy of using acquisitions to rapidly expand its portfolio and customer base.

The provided research materials do not contain any explicit long-term financial targets. Instead, the company's strategic narrative is centered on **qualitative goals and market share gains**. For example, the company highlighted a 17.3% dollar share in the U.S. ready-to-drink energy category, representing a 1.8 point year-over-year increase. This emphasis on market share and distribution signals a company focused on land grab and category disruption, a strategy enabled by the scale of its distribution partnership. The financial performance of the North American business, including its 87% revenue growth in Q2 2025, provides the capital needed to fuel its international expansion efforts.`,
    "INTU": `Intuit's business is organized into four reportable segments: **Global Business Solutions**, **Consumer**, **Credit Karma**, and **ProTax**. This structure demonstrates a clear vertical market strategy, with each segment targeting a distinct customer cohort—small businesses, individual consumers, finance seekers, and professional accountants, respectively. The Global Business Solutions (formerly Small Business & Self-Employed) and Consumer segments are the dual core pillars of the business.

The company’s growth is driven by its overarching strategy to be a **global financial technology platform that powers prosperity**. The unifying theme across all segments is the use of an AI-enabled platform to simplify complex financial tasks. For example, the Consumer segment leverages AI to assist with tax preparation through TurboTax, while the Global Business Solutions segment integrates AI into its QuickBooks platform for financial management. This integrated, AI-centric approach is intended to increase customer engagement and streamline workflows.

No explicit long-term financial targets were found in the provided documents. However, the company has outlined **financial principles that serve as a long-term guiding philosophy**. These include a commitment to achieving double-digit organic revenue growth and ensuring that operating income dollars grow faster than revenue. This philosophy, though not a specific numerical target, provides a clear framework for how management intends to create value for shareholders. The company’s success depends on its ability to leverage a single technological core across its diverse segments, creating a powerful ecosystem with numerous cross-selling opportunities that increase customer stickiness and lifetime value.`,
    "SPGI": `S&P Global is a diversified information services provider that reports its business through five segments: **Market Intelligence, Ratings, Commodity Insights, Mobility, and Indices**. This multi-segment structure reflects the company's extensive portfolio of data, analytics, and benchmark services that cater to a wide array of industries, from financial services and energy to the automotive sector. This diversification provides resilience against downturns in any single market.

The company’s growth narrative is built on its **"Powering Global Markets"** framework and the strategic benefits of its merger with IHS Markit. The company's strategy is to accelerate revenue growth and realize synergies from the merger, creating greater value for its customers and shareholders. A key component of this strategy is the continuous commitment to leveraging its data and analytics to provide "essential intelligence" that helps market participants make informed decisions.

No explicit long-term financial targets were found in the provided documents. The absence of specific, multi-year numerical goals is a rational approach for a company whose performance is highly correlated with macroeconomic conditions. Instead of providing concrete targets, the company signals its strategic priorities through its commitment to leveraging the merger, enhancing its data offerings, and focusing on capital allocation to the most valuable opportunities across its diverse portfolio. The divestiture of the Engineering Solutions segment is a recent example of this commitment to streamlining the business to focus on its most profitable and synergistic assets.`,
    "ADBE": `Adobe reports its business through two segments: **Digital Media** and **Digital Experience**. The Digital Media segment, which includes the flagship Creative Cloud and Document Cloud, is the company's core, generating the majority of its revenue. The Digital Experience segment provides solutions for digital marketing, analytics, and customer experience management. This segmentation allows the company to clearly delineate its two primary customer bases—creative professionals and enterprise marketers.

The company's growth narrative is built on its dominance in the **"AI creative applications category"** and its subscription-based business model. A key growth driver is the continuous integration of AI into its creative tools, a strategy that has resulted in "AI-influenced ARR surpassing $5 billion". Strategic acquisitions, such as Figma and Magento, are intended to expand its ecosystem and fortify its position in both the creative and digital experience markets.

Adobe has provided clear and specific financial targets for the full year 2025. These include a total **revenue target of $23.65 billion to $23.70 billion**, with segment-specific revenue goals and a non-GAAP EPS target of $20.80 to $20.85. This detailed guidance, along with the company's statement that it is "raising" these targets, signals strong business momentum and a high degree of confidence in its strategic direction. The company's ability to directly link its AI investments to a quantifiable revenue metric demonstrates the successful execution of a sophisticated product strategy.`,
    "UBER": `Uber reports its business through three operating and reportable segments: **Mobility, Delivery, and Freight**. The Mobility segment, which includes ride-hailing and carsharing, is the company's core business and the foundation of its global network of users and drivers. The Delivery segment, encompassing food, grocery, and retail delivery, and the Freight segment, a digital marketplace for logistics, are high-growth extensions of this core network. This segmented structure provides a clear picture of how Uber leverages its core business to enter and scale in adjacent markets.

The company's growth narrative is centered on its **"super-app" strategy**, where the strength of its core Mobility business acts as a powerful flywheel. The extensive network of drivers and users in the Mobility segment provides the necessary scale and brand recognition to launch and grow the Delivery and Freight businesses at a lower cost. This platform-based approach creates network effects that increase customer retention and reduce switching costs. Furthermore, the Delivery segment attracts new drivers who may not have access to Mobility-qualified vehicles, further expanding the company's overall ecosystem and increasing the utilization and earnings of its entire platform.

No long-term financial targets were found in the provided research material. This reflects a company that has historically prioritized market share and growth, though recent profitability has become a more prominent theme in its communications. The company's success is tied to its ability to continue expanding its platform and successfully integrating all three of its segments into a cohesive, highly engaging experience for both users and service providers. The segmented reporting is a crucial tool for investors to track the performance and profitability of each of these engines individually.`,
    "NOW": ``, "MDB": ``, "MNDY": ``, "APP": ``, "SE": ``, "NU": ``, "ODD": ``, "FTNT": ``, "OSCR": ``, "BRZE": ``, "EFX": ``, "AXON": ``, "DUOL": ``, "FOUR": ``, "SNAP": ``, "SPOT": ``, "MSCI": ``, "GTLB": ``, "DDOG": ``, "TOST": ``, "LIF": ``, "CRWD": ``, "PLTR": ``, "DASH": ``, "ASML": ``, "FICO": ``
};

export const companies: Company[] = (rawCompanyData as any[]).map((data, index) => {
    const ticker = tickers[data.company as keyof typeof tickers] || data.company.replace(/,?\sInc\.?|\sLtd\.?/g, '').toUpperCase();
    return {
        id: ticker.toLowerCase(),
        ticker: ticker,
        companyName: data.company,
        logoId: `logo-${ticker.toLowerCase().split(' ')[0].replace('(', '').replace(')', '')}`,
        businessLines: data.businessLines,
        portfolioWeight: portfolioWeights[index] || 0,
        dailyChange: dailyChanges[index] || 0,
        investmentThesis: sampleThesis[ticker as keyof typeof sampleThesis] || "No thesis available.",
        scorecardData: sampleScorecard[ticker as keyof typeof sampleScorecard] || { overallScore: 0, quickBlurb: '', categories: [] },
        attributes: data.attributes || {},
    };
}).filter(c => c.id);

export const getCompanyById = (id: string) => {
    return companies.find(c => c.id === id);
}

export const getFirstPrincipleMetric = (company: Company) => {
    const firstPrincipleLine = company.businessLines.find(bl => bl.isFirstPrinciple);
    return firstPrincipleLine ? firstPrincipleLine.quantifiedPosition : "N/A";
}
