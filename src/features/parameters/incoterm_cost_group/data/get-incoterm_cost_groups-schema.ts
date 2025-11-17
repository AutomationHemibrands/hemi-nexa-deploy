import * as z from 'zod';

export const getIncotermCostGroupsSchema = z.object({
  page: z.number().optional(),
  limit: z.number().optional(),
  search: z.string().optional(),
  category: z.string().optional(),
  sortBy: z.string().optional(),
  sortDirection: z.enum(['asc', 'desc']).optional()
});

export type GetIncotermCostGroupsSchema = z.infer<
  typeof getIncotermCostGroupsSchema
>;
// atento al codes en plural
