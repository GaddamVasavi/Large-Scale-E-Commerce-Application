import { paymentsService } from '../../modules/payments/payments.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Payments Domain
 */
export const paymentsResolvers = {
  Query: {
    getPayments: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getPayments(${args.id})`);
      return await paymentsService.findById(args.id);
    },

    listPaymentss: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listPaymentss()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await paymentsService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createPayments: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await paymentsService.create(args.input, operatorId);
    },

    updatePayments: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await paymentsService.update(args.id, args.input, operatorId);
    },

    deletePayments: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await paymentsService.delete(args.id, operatorId);
    },
  },
};
