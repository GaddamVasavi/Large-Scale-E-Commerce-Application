import { usersService } from '../../modules/users/users.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Users Domain
 */
export const usersResolvers = {
  Query: {
    getUsers: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getUsers(${args.id})`);
      return await usersService.findById(args.id);
    },

    listUserss: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listUserss()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await usersService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createUsers: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await usersService.create(args.input, operatorId);
    },

    updateUsers: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await usersService.update(args.id, args.input, operatorId);
    },

    deleteUsers: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await usersService.delete(args.id, operatorId);
    },
  },
};
