import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const quizQuestionSchema = z.object({
  question: z.string(),
  options: z.array(z.string()).min(2),
  correctIndex: z.number().int().min(0),
  explanation: z.string(),
});

const modulos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/modulos' }),
  schema: z.object({
    order: z.number().int().positive(),
    title: z.string(),
    shortTitle: z.string(),
    description: z.string(),
    duration: z.string(),
    phase: z.enum(['Estrategia', 'Estructura y copy', 'Captación y SEO', 'Optimización y cierre']),
    objectives: z.array(z.string()).min(3),
    keyTakeaways: z.array(z.string()).min(3),
    recommendedTool: z
      .object({
        slug: z.string(),
        label: z.string(),
        summary: z.string(),
      })
      .optional(),
    recommendedResources: z.array(z.string()).optional(),
    businessActivity: z.string(),
    quiz: z.array(quizQuestionSchema).min(2),
    sources: z
      .array(
        z.object({
          label: z.string(),
          url: z.string().url(),
        })
      )
      .optional(),
  }),
});

export const collections = { modulos };
