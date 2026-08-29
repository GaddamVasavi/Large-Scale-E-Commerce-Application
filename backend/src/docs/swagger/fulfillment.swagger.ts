/**
 * OpenAPI 3.0 Documentation Schema for Fulfillment Domain
 */

export const fulfillmentSwaggerSchema = {
  tags: [
    {
      name: 'Fulfillment',
      description: 'Operations related to fulfillment management, querying, and mutations',
    },
  ],
  paths: {
    '/fulfillment': {
      get: {
        tags: ['Fulfillment'],
        summary: 'Get paginated list of fulfillment items',
        parameters: [
          { name: 'page', in: 'query', schema: { type: 'integer', default: 1 } },
          { name: 'limit', in: 'query', schema: { type: 'integer', default: 20 } },
          { name: 'sortBy', in: 'query', schema: { type: 'string', default: 'createdAt' } },
          { name: 'sortOrder', in: 'query', schema: { type: 'string', enum: ['asc', 'desc'], default: 'desc' } },
        ],
        responses: {
          200: {
            description: 'Successful retrieval of fulfillment items',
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
        tags: ['Fulfillment'],
        summary: 'Create new fulfillment record',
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
          201: { description: 'Fulfillment created successfully' },
          400: { description: 'Invalid input payload' },
          401: { description: 'Unauthorized request' },
        },
      },
    },
    '/fulfillment/{id}': {
      get: {
        tags: ['Fulfillment'],
        summary: 'Get single fulfillment by ID',
        parameters: [
          { name: 'id', in: 'path', required: true, schema: { type: 'string', format: 'uuid' } },
        ],
        responses: {
          200: { description: 'Fulfillment details retrieved' },
          404: { description: 'Fulfillment not found' },
        },
      },
    },
  },
};
