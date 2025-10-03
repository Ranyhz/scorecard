import { config } from 'dotenv';
config();

import '@/ai/flows/generate-investment-thesis.ts';
import '@/ai/flows/summarize-financial-reports.ts';
import '@/ai/flows/summarize-scorecard-data.ts';
import '@/ai/flows/get-company-financials.ts';
