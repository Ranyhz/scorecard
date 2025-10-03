'use server';
/**
 * @fileOverview Summarizes financial reports to extract key insights relevant to an investment thesis.
 *
 * - summarizeFinancialReport - A function that handles the summarization process.
 * - SummarizeFinancialReportInput - The input type for the summarizeFinancialReport function.
 * - SummarizeFinancialReportOutput - The return type for the summarizeFinancialReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeFinancialReportInputSchema = z.object({
  reportText: z
    .string()
    .describe('The text content of the financial report to summarize.'),
  investmentThesis: z
    .string()
    .optional()
    .describe('The user investment thesis to focus the summarization.'),
});
export type SummarizeFinancialReportInput = z.infer<
  typeof SummarizeFinancialReportInputSchema
>;

const SummarizeFinancialReportOutputSchema = z.object({
  summary: z.string().describe('The summarized key insights from the report.'),
});
export type SummarizeFinancialReportOutput = z.infer<
  typeof SummarizeFinancialReportOutputSchema
>;

export async function summarizeFinancialReport(
  input: SummarizeFinancialReportInput
): Promise<SummarizeFinancialReportOutput> {
  return summarizeFinancialReportFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeFinancialReportPrompt',
  input: {schema: SummarizeFinancialReportInputSchema},
  output: {schema: SummarizeFinancialReportOutputSchema},
  prompt: `You are an expert financial analyst tasked with summarizing financial reports.

  Your goal is to extract key insights that would be relevant to an investor.

  Consider the investor's investment thesis when summarizing the report. If an investment thesis is not provided, provide a general summarization.

  Investment Thesis: {{{investmentThesis}}}

  Financial Report:
  {{reportText}}`,
});

const summarizeFinancialReportFlow = ai.defineFlow(
  {
    name: 'summarizeFinancialReportFlow',
    inputSchema: SummarizeFinancialReportInputSchema,
    outputSchema: SummarizeFinancialReportOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
