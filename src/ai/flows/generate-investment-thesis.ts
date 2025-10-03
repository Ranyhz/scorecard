'use server';

/**
 * @fileOverview A flow to generate an initial draft of an investment thesis for a company.
 *
 * - generateInvestmentThesis - A function that handles the investment thesis generation process.
 * - GenerateInvestmentThesisInput - The input type for the generateInvestmentThesis function.
 * - GenerateInvestmentThesisOutput - The return type for the generateInvestmentThesis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInvestmentThesisInputSchema = z.object({
  companyName: z.string().describe('The name of the company.'),
  businessInformation: z.string().describe('Detailed business information about the company.'),
  scorecardData: z.string().describe('Scorecard data summarizing the company\'s financial health.'),
});
export type GenerateInvestmentThesisInput = z.infer<typeof GenerateInvestmentThesisInputSchema>;

const GenerateInvestmentThesisOutputSchema = z.object({
  investmentThesis: z.string().describe('The generated investment thesis for the company.'),
});
export type GenerateInvestmentThesisOutput = z.infer<typeof GenerateInvestmentThesisOutputSchema>;

export async function generateInvestmentThesis(
  input: GenerateInvestmentThesisInput
): Promise<GenerateInvestmentThesisOutput> {
  return generateInvestmentThesisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateInvestmentThesisPrompt',
  input: {schema: GenerateInvestmentThesisInputSchema},
  output: {schema: GenerateInvestmentThesisOutputSchema},
  prompt: `You are an expert investment analyst. Your task is to generate an initial draft of an investment thesis for a given company.

  Use the provided business information and scorecard data to guide your thoughts and structure the investment thesis.

  Company Name: {{{companyName}}}
  Business Information: {{{businessInformation}}}
  Scorecard Data: {{{scorecardData}}}

  Write a comprehensive investment thesis based on the above information.
  `,
});

const generateInvestmentThesisFlow = ai.defineFlow(
  {
    name: 'generateInvestmentThesisFlow',
    inputSchema: GenerateInvestmentThesisInputSchema,
    outputSchema: GenerateInvestmentThesisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
