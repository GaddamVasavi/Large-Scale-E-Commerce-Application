import { inventoryService } from '../../modules/inventory/inventory.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Inventory Domain
 */
export const inventoryResolvers = {
  Query: {
    getInventory: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getInventory(${args.id})`);
      return await inventoryService.findById(args.id);
    },

    listInventorys: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listInventorys()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await inventoryService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createInventory: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await inventoryService.create(args.input, operatorId);
    },

    updateInventory: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await inventoryService.update(args.id, args.input, operatorId);
    },

    deleteInventory: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await inventoryService.delete(args.id, operatorId);
    },
  },
};
