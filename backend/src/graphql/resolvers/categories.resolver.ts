import { categoriesService } from '../../modules/categories/categories.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Categories Domain
 */
export const categoriesResolvers = {
  Query: {
    getCategories: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getCategories(${args.id})`);
      return await categoriesService.findById(args.id);
    },

    listCategoriess: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listCategoriess()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await categoriesService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createCategories: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await categoriesService.create(args.input, operatorId);
    },

    updateCategories: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await categoriesService.update(args.id, args.input, operatorId);
    },

    deleteCategories: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await categoriesService.delete(args.id, operatorId);
    },
  },
};
