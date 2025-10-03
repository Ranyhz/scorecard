'use server';
/**
 * @fileOverview A flow to get the latest stock price and YTD change for a company.
 *
 * - getStockPrice - A function that handles fetching stock data.
 * - GetStockPriceInput - The input type for the getStockPrice function.
 * - GetStockPriceOutput - The return type for the getStockPrice function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import yahooFinance from 'yahoo-finance2';

const GetStockPriceInputSchema = z.object({
  ticker: z.string().describe('The stock ticker symbol.'),
});
export type GetStockPriceInput = z.infer<typeof GetStockPriceInputSchema>;

const GetStockPriceOutputSchema = z.object({
  price: z.number().describe('The latest stock price.'),
  ytdChange: z.number().describe('The year-to-date percentage change.'),
});
export type GetStockPriceOutput = z.infer<typeof GetStockPriceOutputSchema>;

async function fetchStockData(ticker: string): Promise<GetStockPriceOutput> {
    const [quote, history] = await Promise.all([
        yahooFinance.quote(ticker),
        yahooFinance.historical(ticker, { period1: new Date(new Date().getFullYear(), 0, 1) })
    ]);

    if (!quote || !quote.regularMarketPrice || !history || history.length === 0) {
        throw new Error(`Could not fetch data for ${ticker}`);
    }

    const currentPrice = quote.regularMarketPrice;
    const startOfYearPrice = history[0].open;
    
    const ytdChange = (currentPrice - startOfYearPrice) / startOfYearPrice;

    return {
        price: currentPrice,
        ytdChange: ytdChange,
    };
}


export const getStockPriceFlow = ai.defineFlow(
  {
    name: 'getStockPriceFlow',
    inputSchema: GetStockPriceInputSchema,
    outputSchema: GetStockPriceOutputSchema,
  },
  async ({ ticker }) => {
    return await fetchStockData(ticker);
  }
);


export async function getStockPrice(
    input: GetStockPriceInput
): Promise<GetStockPriceOutput> {
    return getStockPriceFlow(input);
}
