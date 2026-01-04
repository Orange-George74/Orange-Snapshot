import { z } from 'zod';
import { networkStats, recentBlocks, insertNetworkStatSchema, insertRecentBlockSchema } from './schema';

export const api = {
  stats: {
    list: {
      method: 'GET' as const,
      path: '/api/stats',
      responses: {
        200: z.array(z.custom<typeof networkStats.$inferSelect>()),
      },
    },
    latest: {
      method: 'GET' as const,
      path: '/api/stats/latest',
      responses: {
        200: z.custom<typeof networkStats.$inferSelect>(),
      },
    },
  },
  blocks: {
    list: {
      method: 'GET' as const,
      path: '/api/blocks',
      responses: {
        200: z.array(z.custom<typeof recentBlocks.$inferSelect>()),
      },
    },
  },
};
