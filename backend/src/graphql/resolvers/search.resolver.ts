import { searchService } from '../../modules/search/search.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Search Domain
 */
export const searchResolvers = {
  Query: {
    getSearch: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getSearch(${args.id})`);
      return await searchService.findById(args.id);
    },

    listSearchs: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listSearchs()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await searchService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createSearch: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await searchService.create(args.input, operatorId);
    },

    updateSearch: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await searchService.update(args.id, args.input, operatorId);
    },

    deleteSearch: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await searchService.delete(args.id, operatorId);
    },
  },
};
