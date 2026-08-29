/**
 * OpenAPI 3.0 Documentation Schema for Returns Domain
 */

export const returnsSwaggerSchema = {
  tags: [
    {
      name: 'Returns',
      description: 'Operations related to returns management, querying, and mutations',
    },
  ],
  paths: {
    '/returns': {
      get: {
        tags: ['Returns'],
        summary: 'Get paginated list of returns items',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
          { name: 'sortBy', in: 'query', schema: { type: 'string', default: 'createdAt' } },
          { name: 'sortOrder', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' } },
        ],
        responses: {
          200: {
            description: 'Successful retrieval of returns items',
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
        tags: ['Returns'],
        summary: 'Create new returns record',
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
          201: { description: 'Returns created successfully' },
          400: { description: 'Invalid input payload' },
          401: { description: 'Unauthorized request' },
        },
      },
    },
    '/returns/{id}': {
      get: {
        tags: ['Returns'],
        summary: 'Get single returns by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        responses: {
          200: { description: 'Returns details retrieved' },
          404: { description: 'Returns not found' },
        },
      },
    },
  },
};
