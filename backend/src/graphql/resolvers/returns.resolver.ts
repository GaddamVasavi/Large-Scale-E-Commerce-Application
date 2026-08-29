import { returnsService } from '../../modules/returns/returns.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Returns Domain
 */
export const returnsResolvers = {
  Query: {
    getReturns: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getReturns(${args.id})`);
      return await returnsService.findById(args.id);
    },

    listReturnss: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listReturnss()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await returnsService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createReturns: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await returnsService.create(args.input, operatorId);
    },

    updateReturns: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await returnsService.update(args.id, args.input, operatorId);
    },

    deleteReturns: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await returnsService.delete(args.id, operatorId);
    },
  },
};
