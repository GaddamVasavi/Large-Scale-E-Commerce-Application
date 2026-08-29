import { ordersService } from '../../modules/orders/orders.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Orders Domain
 */
export const ordersResolvers = {
  Query: {
    getOrders: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getOrders(${args.id})`);
      return await ordersService.findById(args.id);
    },

    listOrderss: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listOrderss()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await ordersService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createOrders: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await ordersService.create(args.input, operatorId);
    },

    updateOrders: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await ordersService.update(args.id, args.input, operatorId);
    },

    deleteOrders: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await ordersService.delete(args.id, operatorId);
    },
  },
};
