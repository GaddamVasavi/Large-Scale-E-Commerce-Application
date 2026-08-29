import { wishlistService } from '../../modules/wishlist/wishlist.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Wishlist Domain
 */
export const wishlistResolvers = {
  Query: {
    getWishlist: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getWishlist(${args.id})`);
      return await wishlistService.findById(args.id);
    },

    listWishlists: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listWishlists()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await wishlistService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createWishlist: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await wishlistService.create(args.input, operatorId);
    },

    updateWishlist: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await wishlistService.update(args.id, args.input, operatorId);
    },

    deleteWishlist: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await wishlistService.delete(args.id, operatorId);
    },
  },
};
