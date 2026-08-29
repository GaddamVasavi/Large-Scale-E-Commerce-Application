import { loyaltyService } from '../../modules/loyalty/loyalty.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Loyalty Domain
 */
export const loyaltyResolvers = {
  Query: {
    getLoyalty: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getLoyalty(${args.id})`);
      return await loyaltyService.findById(args.id);
    },

    listLoyaltys: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listLoyaltys()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await loyaltyService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createLoyalty: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await loyaltyService.create(args.input, operatorId);
    },

    updateLoyalty: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await loyaltyService.update(args.id, args.input, operatorId);
    },

    deleteLoyalty: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await loyaltyService.delete(args.id, operatorId);
    },
  },
};
