'use server';
/**
 * @fileOverview Summarizes scorecard data for a company, highlighting key strengths and weaknesses.
 *
 * - summarizeScorecardData - A function that handles the summarization process.
 * - SummarizeScorecardDataInput - The input type for the summarizeScorecardData function.
 * - SummarizeScorecardDataOutput - The return type for the summarizeScorecardData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeScorecardDataInputSchema = z.object({
  scorecardData: z
    .string()
    .describe('The scorecard data to summarize, including overall score, profitability metrics, growth metrics, etc.'),
  companyName: z.string().describe('The name of the company.'),
});
export type SummarizeScorecardDataInput = z.infer<
  typeof SummarizeScorecardDataInputSchema
>;

const SummarizeScorecardDataOutputSchema = z.object({
  summary: z.string().describe('The summarized key insights from the scorecard data, highlighting strengths and weaknesses.'),
});
export type SummarizeScorecardDataOutput = z.infer<
  typeof SummarizeScorecardDataOutputSchema
>;

export async function summarizeScorecardData(
  input: SummarizeScorecardDataInput
): Promise<SummarizeScorecardDataOutput> {
  return summarizeScorecardDataFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeScorecardDataPrompt',
  input: {schema: SummarizeScorecardDataInputSchema},
  output: {schema: SummarizeScorecardDataOutputSchema},
  prompt: `You are an expert financial analyst tasked with summarizing scorecard data for a company.

  Your goal is to extract key insights, highlighting both strengths and weaknesses, to provide a quick overview for an investor.

  Company Name: {{{companyName}}}

  Scorecard Data:
  {{scorecardData}}`,
});

const summarizeScorecardDataFlow = ai.defineFlow(
  {
    name: 'summarizeScorecardDataFlow',
    inputSchema: SummarizeScorecardDataInputSchema,
    outputSchema: SummarizeScorecardDataOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
