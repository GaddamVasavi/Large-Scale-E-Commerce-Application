import { supportService } from '../../modules/support/support.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Support Domain
 */
export const supportResolvers = {
  Query: {
    getSupport: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getSupport(${args.id})`);
      return await supportService.findById(args.id);
    },

    listSupports: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listSupports()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await supportService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createSupport: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await supportService.create(args.input, operatorId);
    },

    updateSupport: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await supportService.update(args.id, args.input, operatorId);
    },

    deleteSupport: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await supportService.delete(args.id, operatorId);
    },
  },
};
