/**
 * OpenAPI 3.0 Documentation Schema for Vendors Domain
 */

export const vendorsSwaggerSchema = {
  tags: [
    {
      name: 'Vendors',
      description: 'Operations related to vendors management, querying, and mutations',
    },
  ],
  paths: {
    '/vendors': {
      get: {
        tags: ['Vendors'],
        summary: 'Get paginated list of vendors items',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
          { name: 'sortBy', in: 'query', schema: { type: 'string', default: 'createdAt' } },
          { name: 'sortOrder', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' } },
        ],
        responses: {
          200: {
            description: 'Successful retrieval of vendors items',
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
        tags: ['Vendors'],
        summary: 'Create new vendors record',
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
          201: { description: 'Vendors created successfully' },
          400: { description: 'Invalid input payload' },
          401: { description: 'Unauthorized request' },
        },
      },
    },
    '/vendors/{id}': {
      get: {
        tags: ['Vendors'],
        summary: 'Get single vendors by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        responses: {
          200: { description: 'Vendors details retrieved' },
          404: { description: 'Vendors not found' },
        },
      },
    },
  },
};
