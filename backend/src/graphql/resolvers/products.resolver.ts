import { productsService } from '../../modules/products/products.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Products Domain
 */
export const productsResolvers = {
  Query: {
    getProducts: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getProducts(${args.id})`);
      return await productsService.findById(args.id);
    },

    listProductss: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listProductss()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await productsService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createProducts: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await productsService.create(args.input, operatorId);
    },

    updateProducts: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await productsService.update(args.id, args.input, operatorId);
    },

    deleteProducts: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await productsService.delete(args.id, operatorId);
    },
  },
};
