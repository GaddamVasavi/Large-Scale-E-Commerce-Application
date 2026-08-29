import { fulfillmentService } from '../../modules/fulfillment/fulfillment.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Fulfillment Domain
 */
export const fulfillmentResolvers = {
  Query: {
    getFulfillment: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getFulfillment(${args.id})`);
      return await fulfillmentService.findById(args.id);
    },

    listFulfillments: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listFulfillments()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await fulfillmentService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createFulfillment: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await fulfillmentService.create(args.input, operatorId);
    },

    updateFulfillment: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await fulfillmentService.update(args.id, args.input, operatorId);
    },

    deleteFulfillment: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await fulfillmentService.delete(args.id, operatorId);
    },
  },
};
