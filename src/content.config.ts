import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

import { MOODS } from './components/gameItem';

const rating = z.number().int().min(1).max(5);

const games = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/games' }),
  schema: z.object({
    title: z.string(),
    order: z.number().int(),
    family: z.enum(['Shedding', 'Climbing', 'Trick-taking', 'Betting', 'Rummy']),
    tagline: z.string(),
    playersMin: z.number().int(),
    playersMax: z.number().int(),
    lengthMin: z.number().int(), // minutes
    lengthMax: z.number().int(),
    teachMinutes: z.number().int(),
    luck: rating,
    skill: rating,
    memory: rating,
    talk: rating,
    partnership: z.boolean().default(false),
    mood: z.array(z.enum(MOODS)).min(1).max(2),
  }),
});

export const collections = { games };
