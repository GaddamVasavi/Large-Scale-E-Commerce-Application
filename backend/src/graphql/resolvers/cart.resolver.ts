import { cartService } from '../../modules/cart/cart.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Cart Domain
 */
export const cartResolvers = {
  Query: {
    getCart: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getCart(${args.id})`);
      return await cartService.findById(args.id);
    },

    listCarts: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listCarts()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await cartService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createCart: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await cartService.create(args.input, operatorId);
    },

    updateCart: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await cartService.update(args.id, args.input, operatorId);
    },

    deleteCart: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await cartService.delete(args.id, operatorId);
    },
  },
};
