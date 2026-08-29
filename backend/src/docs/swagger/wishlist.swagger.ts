/**
 * OpenAPI 3.0 Documentation Schema for Wishlist Domain
 */

export const wishlistSwaggerSchema = {
  tags: [
    {
      name: 'Wishlist',
      description: 'Operations related to wishlist management, querying, and mutations',
    },
  ],
  paths: {
    '/wishlist': {
      get: {
        tags: ['Wishlist'],
        summary: 'Get paginated list of wishlist items',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
          { name: 'sortBy', in: 'query', schema: { type: 'string', default: 'createdAt' } },
          { name: 'sortOrder', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' } },
        ],
        responses: {
          200: {
            description: 'Successful retrieval of wishlist items',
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
        tags: ['Wishlist'],
        summary: 'Create new wishlist record',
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
          201: { description: 'Wishlist created successfully' },
          400: { description: 'Invalid input payload' },
          401: { description: 'Unauthorized request' },
        },
      },
    },
    '/wishlist/{id}': {
      get: {
        tags: ['Wishlist'],
        summary: 'Get single wishlist by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        responses: {
          200: { description: 'Wishlist details retrieved' },
          404: { description: 'Wishlist not found' },
        },
      },
    },
  },
};
