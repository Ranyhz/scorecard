'use server';
/**
 * @fileOverview A flow to get comprehensive financial data for a company.
 *
 * - getCompanyFinancials - A function that handles fetching company data.
 * - GetCompanyFinancialsInput - The input type for the getCompanyFinancials function.
 * - GetCompanyFinancialsOutput - The return type for the getCompanyFinancials function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import yahooFinance from 'yahoo-finance2';

const GetCompanyFinancialsInputSchema = z.object({
  ticker: z.string().describe('The stock ticker symbol.'),
});
export type GetCompanyFinancialsInput = z.infer<typeof GetCompanyFinancialsInputSchema>;

const GetCompanyFinancialsOutputSchema = z.object({
  price: z.number().optional().describe('The latest stock price.'),
  ytdChange: z.number().optional().describe('The year-to-date percentage change.'),
  marketCap: z.number().optional().describe('Market capitalization.'),
  trailingPE: z.number().optional().describe('Trailing P/E ratio.'),
  forwardPE: z.number().optional().describe('Forward P/E ratio.'),
  dividendYield: z.number().optional().describe('Dividend yield.'),
  grossMargin: z.number().optional().describe('Gross margin.'),
  operatingMargin: z.number().optional().describe('Operating margin.'),
  netProfitMargin: z.number().optional().describe('Net profit margin.'),
  returnOnEquity: z.number().optional().describe('Return on equity.'),
  returnOnAssets: z,
  currentRatio: z.number().optional().describe('Current ratio.'),
  debtToEquity: z.number().optional().describe('Debt to equity ratio.'),
  quarterlyRevenueGrowthYOY: z.number().optional().describe('Quarterly revenue growth year-over-year.'),
  quarterlyEarningsGrowthYOY: z.number().optional().describe('Quarterly earnings growth year-over-year.'),
  priceToSalesTTM: z.number().optional().describe('Price to sales TTM.'),
  priceToBook: z.number().optional().describe('Price to book ratio.'),
  analystConsensus: z.string().optional().describe('Analyst consensus recommendation.'),
  analystTargetPrice: z.number().optional().describe('Analyst target price.'),
});
export type GetCompanyFinancialsOutput = z.infer<typeof GetCompanyFinancialsOutputSchema>;

async function fetchFinancialData(ticker: string): Promise<GetCompanyFinancialsOutput> {
    const [quote, summaryDetail, defaultKeyStatistics, financialData, earningsTrend] = await Promise.all([
        yahooFinance.quote(ticker),
        yahooFinance.quoteSummary(ticker, { modules: ["summaryDetail"] }).then(res => res.summaryDetail),
        yahooFinance.quoteSummary(ticker, { modules: ["defaultKeyStatistics"] }).then(res => res.defaultKeyStatistics),
        yahooFinance.quoteSummary(ticker, { modules: ["financialData"] }).then(res => res.financialData),
        yahooFinance.quoteSummary(ticker, { modules: ["earningsTrend"] }).then(res => res.earningsTrend),
    ]);
    
    const history = await yahooFinance.historical(ticker, { period1: new Date(new Date().getFullYear(), 0, 1) });
    
    let ytdChange: number | undefined;
    if (quote?.regularMarketPrice && history && history.length > 0) {
        const currentPrice = quote.regularMarketPrice;
        const startOfYearPrice = history[0].open;
        ytdChange = (currentPrice - startOfYearPrice) / startOfYearPrice;
    }

    const earningsGrowth = earningsTrend?.trend?.find(t => t.period === '0q')?.earningsEstimate?.growth;

    return {
        price: quote?.regularMarketPrice,
        ytdChange: ytdChange,
        marketCap: summaryDetail?.marketCap,
        trailingPE: summaryDetail?.trailingPE,
        forwardPE: summaryDetail?.forwardPE,
        dividendYield: summaryDetail?.dividendYield,
        grossMargin: financialData?.grossMargins,
        operatingMargin: financialData?.operatingMargins,
        netProfitMargin: financialData?.profitMargins,
        returnOnEquity: financialData?.returnOnEquity,
        returnOnAssets: financialData?.returnOnAssets,
        currentRatio: financialData?.currentRatio,
        debtToEquity: financialData?.debtToEquity,
        quarterlyRevenueGrowthYOY: financialData?.revenueGrowth,
        quarterlyEarningsGrowthYOY: typeof earningsGrowth === 'number' ? earningsGrowth : undefined,
        priceToSalesTTM: summaryDetail?.priceToSalesTrailing12Months,
        priceToBook: defaultKeyStatistics?.priceToBook,
        analystConsensus: financialData?.recommendationKey,
        analystTargetPrice: financialData?.targetMeanPrice,
    };
}

export const getCompanyFinancialsFlow = ai.defineFlow(
  {
    name: 'getCompanyFinancialsFlow',
    inputSchema: GetCompanyFinancialsInputSchema,
    outputSchema: GetCompanyFinancialsOutputSchema,
  },
  async ({ ticker }) => {
    return await fetchFinancialData(ticker);
  }
);


export async function getCompanyFinancials(
    input: GetCompanyFinancialsInput
): Promise<GetCompanyFinancialsOutput> {
    return getCompanyFinancialsFlow(input);
}
