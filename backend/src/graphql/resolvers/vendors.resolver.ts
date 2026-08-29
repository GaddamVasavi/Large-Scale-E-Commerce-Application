import { vendorsService } from '../../modules/vendors/vendors.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Vendors Domain
 */
export const vendorsResolvers = {
  Query: {
    getVendors: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getVendors(${args.id})`);
      return await vendorsService.findById(args.id);
    },

    listVendorss: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listVendorss()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await vendorsService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createVendors: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await vendorsService.create(args.input, operatorId);
    },

    updateVendors: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await vendorsService.update(args.id, args.input, operatorId);
    },

    deleteVendors: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await vendorsService.delete(args.id, operatorId);
    },
  },
};
