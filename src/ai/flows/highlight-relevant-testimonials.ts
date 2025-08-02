'use server';

/**
 * @fileOverview This file defines a Genkit flow to highlight relevant testimonials based on the provided services.
 *
 * highlightRelevantTestimonials - A function that takes a list of testimonials and services and returns the testimonials that best highlight those services.
 * HighlightRelevantTestimonialsInput - The input type for the highlightRelevantTestimonials function.
 * HighlightRelevantTestimonialsOutput - The return type for the highlightRelevantTestimonials function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const HighlightRelevantTestimonialsInputSchema = z.object({
  testimonials: z
    .array(
      z.string().describe('A client testimonial about OrbiQ Digital Services.')
    )
    .describe('A list of client testimonials.'),
  services: z
    .array(z.string().describe('A service offered by OrbiQ Digital Services.'))
    .describe('A list of services offered by OrbiQ Digital Services.'),
});
export type HighlightRelevantTestimonialsInput = z.infer<typeof HighlightRelevantTestimonialsInputSchema>;

const HighlightRelevantTestimonialsOutputSchema = z.object({
  relevantTestimonials: z
    .array(
      z.string().describe('A client testimonial that highlights the services.')
    )
    .describe('A list of client testimonials that are relevant to the services.'),
});
export type HighlightRelevantTestimonialsOutput = z.infer<typeof HighlightRelevantTestimonialsOutputSchema>;

export async function highlightRelevantTestimonials(
  input: HighlightRelevantTestimonialsInput
): Promise<HighlightRelevantTestimonialsOutput> {
  return highlightRelevantTestimonialsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'highlightRelevantTestimonialsPrompt',
  input: {schema: HighlightRelevantTestimonialsInputSchema},
  output: {schema: HighlightRelevantTestimonialsOutputSchema},
  prompt: `You are an expert marketing assistant specializing in highlighting client testimonials that best showcase the services offered by OrbiQ Digital Services.

You will receive a list of testimonials and a list of services.

Your task is to identify the testimonials that are most relevant to the services offered.

Services:
{{#each services}}
- {{this}}
{{/each}}

Testimonials:
{{#each testimonials}}
- {{this}}
{{/each}}

Return only the testimonials that are relevant to the services offered. Do not include any testimonials that are not relevant to the services offered.

Output only the relevant testimonials.

Here is the JSON schema for the output:
${JSON.stringify(HighlightRelevantTestimonialsOutputSchema.shape, null, 2)}`,
});

const highlightRelevantTestimonialsFlow = ai.defineFlow(
  {
    name: 'highlightRelevantTestimonialsFlow',
    inputSchema: HighlightRelevantTestimonialsInputSchema,
    outputSchema: HighlightRelevantTestimonialsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
