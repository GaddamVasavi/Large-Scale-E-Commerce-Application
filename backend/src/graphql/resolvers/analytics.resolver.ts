import { analyticsService } from '../../modules/analytics/analytics.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Analytics Domain
 */
export const analyticsResolvers = {
  Query: {
    getAnalytics: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getAnalytics(${args.id})`);
      return await analyticsService.findById(args.id);
    },

    listAnalyticss: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listAnalyticss()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await analyticsService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createAnalytics: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await analyticsService.create(args.input, operatorId);
    },

    updateAnalytics: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await analyticsService.update(args.id, args.input, operatorId);
    },

    deleteAnalytics: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await analyticsService.delete(args.id, operatorId);
    },
  },
};
