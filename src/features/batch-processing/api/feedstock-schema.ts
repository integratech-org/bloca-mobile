import { z } from 'zod';

export const proportionSchema = z.enum([
  '30/70',
  '40/60',
  '50/50',
  '60/40',
  '70/30',
  '80/20',
]);
export type Proportion = z.infer<typeof proportionSchema>;

export const PROPORTIONS = proportionSchema.options;

export const coolingTimeSchema = z.enum(['5 min', '10 min']);
export type CoolingTime = z.infer<typeof coolingTimeSchema>;

export const COOLING_TIMES = coolingTimeSchema.options;
