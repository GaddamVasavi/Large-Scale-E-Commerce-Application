/**
 * OpenAPI 3.0 Documentation Schema for Loyalty Domain
 */

export const loyaltySwaggerSchema = {
  tags: [
    {
      name: 'Loyalty',
      description: 'Operations related to loyalty management, querying, and mutations',
    },
  ],
  paths: {
    '/loyalty': {
      get: {
        tags: ['Loyalty'],
        summary: 'Get paginated list of loyalty items',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
          { name: 'sortBy', in: 'query', schema: { type: 'string', default: 'createdAt' } },
          { name: 'sortOrder', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' } },
        ],
        responses: {
          200: {
            description: 'Successful retrieval of loyalty items',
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
        tags: ['Loyalty'],
        summary: 'Create new loyalty record',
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
          201: { description: 'Loyalty created successfully' },
          400: { description: 'Invalid input payload' },
          401: { description: 'Unauthorized request' },
        },
      },
    },
    '/loyalty/{id}': {
      get: {
        tags: ['Loyalty'],
        summary: 'Get single loyalty by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        responses: {
          200: { description: 'Loyalty details retrieved' },
          404: { description: 'Loyalty not found' },
        },
      },
    },
  },
};
