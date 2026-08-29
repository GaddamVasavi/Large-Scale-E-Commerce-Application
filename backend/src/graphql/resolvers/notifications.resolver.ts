import { notificationsService } from '../../modules/notifications/notifications.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Notifications Domain
 */
export const notificationsResolvers = {
  Query: {
    getNotifications: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getNotifications(${args.id})`);
      return await notificationsService.findById(args.id);
    },

    listNotificationss: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listNotificationss()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await notificationsService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createNotifications: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await notificationsService.create(args.input, operatorId);
    },

    updateNotifications: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await notificationsService.update(args.id, args.input, operatorId);
    },

    deleteNotifications: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await notificationsService.delete(args.id, operatorId);
    },
  },
};
