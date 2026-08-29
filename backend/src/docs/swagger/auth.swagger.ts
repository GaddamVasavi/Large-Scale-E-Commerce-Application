/**
 * OpenAPI 3.0 Documentation Schema for Auth Domain
 */

export const authSwaggerSchema = {
  tags: [
    {
      name: 'Auth',
      description: 'Operations related to auth management, querying, and mutations',
    },
  ],
  paths: {
    '/auth': {
      get: {
        tags: ['Auth'],
        summary: 'Get paginated list of auth items',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
          { name: 'sortBy', in: 'query', schema: { type: 'string', default: 'createdAt' } },
          { name: 'sortOrder', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' } },
        ],
        responses: {
          200: {
            description: 'Successful retrieval of auth items',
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
        tags: ['Auth'],
        summary: 'Create new auth record',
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
          201: { description: 'Auth created successfully' },
          400: { description: 'Invalid input payload' },
          401: { description: 'Unauthorized request' },
        },
      },
    },
    '/auth/{id}': {
      get: {
        tags: ['Auth'],
        summary: 'Get single auth by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        responses: {
          200: { description: 'Auth details retrieved' },
          404: { description: 'Auth not found' },
        },
      },
    },
  },
};
