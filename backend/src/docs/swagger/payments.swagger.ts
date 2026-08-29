/**
 * OpenAPI 3.0 Documentation Schema for Payments Domain
 */

export const paymentsSwaggerSchema = {
  tags: [
    {
      name: 'Payments',
      description: 'Operations related to payments management, querying, and mutations',
    },
  ],
  paths: {
    '/payments': {
      get: {
        tags: ['Payments'],
        summary: 'Get paginated list of payments items',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
          { name: 'sortBy', in: 'query', schema: { type: 'string', default: 'createdAt' } },
          { name: 'sortOrder', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' } },
        ],
        responses: {
          200: {
            description: 'Successful retrieval of payments items',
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
        tags: ['Payments'],
        summary: 'Create new payments record',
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
          201: { description: 'Payments created successfully' },
          400: { description: 'Invalid input payload' },
          401: { description: 'Unauthorized request' },
        },
      },
    },
    '/payments/{id}': {
      get: {
        tags: ['Payments'],
        summary: 'Get single payments by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        responses: {
          200: { description: 'Payments details retrieved' },
          404: { description: 'Payments not found' },
        },
      },
    },
  },
};
