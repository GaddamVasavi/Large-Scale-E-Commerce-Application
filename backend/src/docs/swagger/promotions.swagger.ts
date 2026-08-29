/**
 * OpenAPI 3.0 Documentation Schema for Promotions Domain
 */

export const promotionsSwaggerSchema = {
  tags: [
    {
      name: 'Promotions',
      description: 'Operations related to promotions management, querying, and mutations',
    },
  ],
  paths: {
    '/promotions': {
      get: {
        tags: ['Promotions'],
        summary: 'Get paginated list of promotions items',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
          { name: 'sortBy', in: 'query', schema: { type: 'string', default: 'createdAt' } },
          { name: 'sortOrder', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' } },
        ],
        responses: {
          200: {
            description: 'Successful retrieval of promotions items',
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
        tags: ['Promotions'],
        summary: 'Create new promotions record',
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
          201: { description: 'Promotions created successfully' },
          400: { description: 'Invalid input payload' },
          401: { description: 'Unauthorized request' },
        },
      },
    },
    '/promotions/{id}': {
      get: {
        tags: ['Promotions'],
        summary: 'Get single promotions by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        responses: {
          200: { description: 'Promotions details retrieved' },
          404: { description: 'Promotions not found' },
        },
      },
    },
  },
};
