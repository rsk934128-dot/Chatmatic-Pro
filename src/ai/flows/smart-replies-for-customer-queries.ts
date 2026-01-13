'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating smart, human-sounding replies to customer queries.
 *
 * - smartRepliesForCustomerQueries - A function that handles the generation of smart replies based on user input and previous conversation turns.
 * - SmartRepliesInput - The input type for the smartRepliesForCustomerQueries function.
 * - SmartRepliesOutput - The return type for the smartRepliesForCustomerQueries function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartRepliesInputSchema = z.object({
  userInput: z.string().describe('The latest user input/query.'),
  conversationHistory: z.array(z.object({
    role: z.enum(['user', 'bot']).describe('The role of the speaker (user or bot).'),
    content: z.string().describe('The content of the message.'),
  })).optional().describe('The previous conversation history (optional).'),
});
export type SmartRepliesInput = z.infer<typeof SmartRepliesInputSchema>;

const SmartRepliesOutputSchema = z.object({
  smartReply: z.string().describe('The generated smart, human-sounding reply.'),
});
export type SmartRepliesOutput = z.infer<typeof SmartRepliesOutputSchema>;

export async function smartRepliesForCustomerQueries(input: SmartRepliesInput): Promise<SmartRepliesOutput> {
  return smartRepliesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartRepliesPrompt',
  input: {schema: SmartRepliesInputSchema},
  output: {schema: SmartRepliesOutputSchema},
  prompt: `You are a helpful customer service chatbot. Generate a smart, human-sounding reply to the user's input, incorporating information from the previous conversation turns where available.

Previous Conversation History:
{{#each conversationHistory}}
  {{role}}: {{content}}
{{/each}}

User Input: {{{userInput}}}

Reply: `,
});

const smartRepliesFlow = ai.defineFlow(
  {
    name: 'smartRepliesFlow',
    inputSchema: SmartRepliesInputSchema,
    outputSchema: SmartRepliesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
