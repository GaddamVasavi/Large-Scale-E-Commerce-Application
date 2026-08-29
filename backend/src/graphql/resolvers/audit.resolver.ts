import { auditService } from '../../modules/audit/audit.service';
import { logger } from '../../config/logger';

/**
 * GraphQL Query & Mutation Resolvers for Audit Domain
 */
export const auditResolvers = {
  Query: {
    getAudit: async (_parent: any, args: { id: string }, context: any) => {
      logger.info(`[GraphQL] Query getAudit(${args.id})`);
      return await auditService.findById(args.id);
    },

    listAudits: async (_parent: any, args: { page?: number; limit?: number; filters?: any }, context: any) => {
      logger.info(`[GraphQL] Query listAudits()`);
      const page = args.page || 1;
      const limit = args.limit || 20;
      return await auditService.findAll({ page, limit, sortBy: 'createdAt', sortOrder: 'desc', filters: args.filters || {} });
    },
  },

  Mutation: {
    createAudit: async (_parent: any, args: { input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await auditService.create(args.input, operatorId);
    },

    updateAudit: async (_parent: any, args: { id: string; input: any }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await auditService.update(args.id, args.input, operatorId);
    },

    deleteAudit: async (_parent: any, args: { id: string }, context: any) => {
      const operatorId = context.user?.id || 'graphql_user';
      return await auditService.delete(args.id, operatorId);
    },
  },
};
