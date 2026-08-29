/**
 * OpenAPI 3.0 Documentation Schema for Analytics Domain
 */

export const analyticsSwaggerSchema = {
  tags: [
    {
      name: 'Analytics',
      description: 'Operations related to analytics management, querying, and mutations',
    },
  ],
  paths: {
    '/analytics': {
      get: {
        tags: ['Analytics'],
        summary: 'Get paginated list of analytics items',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
          { name: 'sortBy', in: 'query', schema: { type: 'string', default: 'createdAt' } },
          { name: 'sortOrder', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' } },
        ],
        responses: {
          200: {
            description: 'Successful retrieval of analytics items',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    success: { type: 'boolean' },
                    data: { type: 'array', items: { type: 'object' } },
                    pagination: { type: 'object' },
                  },
                },
              },
            },
          },
        },
      },
      post: {
        tags: ['Analytics'],
        summary: 'Create new analytics record',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                type: 'object',
                required: ['name'],
                properties: {
                  name: { type: 'string' },
                  description: { type: 'string' },
                  status: { type: 'string' },
                  isActive: { type: 'boolean' },
                },
              },
            },
          },
        },
        responses: {
          201: { description: 'Analytics created successfully' },
          400: { description: 'Invalid input payload' },
          401: { description: 'Unauthorized request' },
        },
      },
    },
    '/analytics/{id}': {
      get: {
        tags: ['Analytics'],
        summary: 'Get single analytics by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        responses: {
          200: { description: 'Analytics details retrieved' },
          404: { description: 'Analytics not found' },
        },
      },
    },
  },
};
