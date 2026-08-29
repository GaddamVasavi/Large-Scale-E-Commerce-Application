import { reviewsService } from '../../modules/reviews/reviews.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Reviews Domain
 */
export const reviewsResolvers = {
  Query: {
    getReviews: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getReviews(${args.id})`);
      return await reviewsService.findById(args.id);
    },

    listReviewss: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listReviewss()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await reviewsService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createReviews: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await reviewsService.create(args.input, operatorId);
    },

    updateReviews: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await reviewsService.update(args.id, args.input, operatorId);
    },

    deleteReviews: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await reviewsService.delete(args.id, operatorId);
    },
  },
};
