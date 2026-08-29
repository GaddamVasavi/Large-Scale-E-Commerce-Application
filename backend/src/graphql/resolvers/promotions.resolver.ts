import { promotionsService } from '../../modules/promotions/promotions.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Promotions Domain
 */
export const promotionsResolvers = {
  Query: {
    getPromotions: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getPromotions(${args.id})`);
      return await promotionsService.findById(args.id);
    },

    listPromotionss: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listPromotionss()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await promotionsService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createPromotions: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await promotionsService.create(args.input, operatorId);
    },

    updatePromotions: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await promotionsService.update(args.id, args.input, operatorId);
    },

    deletePromotions: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await promotionsService.delete(args.id, operatorId);
    },
  },
};
