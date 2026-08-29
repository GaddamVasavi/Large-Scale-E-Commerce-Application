import { rest } from 'msw';
import { MOCK_USERS_ITEMS, MOCK_USERS_STATS } from '../usersMocks';

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

/**
 * MSW Network Interception Handlers for Users Domain
 */
export const usersHandlers = [
  // List endpoint with pagination and filtering simulation
  rest.get(`${API_BASE}/users`, (req, res, ctx) => {
    const page = parseInt(req.url.searchParams.get('page') || '1', 10);
    const limit = parseInt(req.url.searchParams.get('limit') || '20', 10);
    const search = req.url.searchParams.get('search') || '';

    let filtered = [...MOCK_USERS_ITEMS];
    if (search) {
      filtered = filtered.filter(item => 
        item.name?.toLowerCase().includes(search.toLowerCase()) ||
        item.description?.toLowerCase().includes(search.toLowerCase())
      );
    }

    const startIndex = (page - 1) * limit;
    const paginatedItems = filtered.slice(startIndex, startIndex + limit);

    return res(
      ctx.status(200),
      ctx.json({
        success: true,
        data: paginatedItems,
        pagination: {
          page,
          limit,
          totalCount: filtered.length,
          totalPages: Math.ceil(filtered.length / limit) || 1,
        },
        message: 'Users items fetched successfully from mock provider',
      })
    );
  }),

  // Detail endpoint
  rest.get(`${API_BASE}/users/:id`, (req, res, ctx) => {
    const { id } = req.params;
    const item = MOCK_USERS_ITEMS.find(i => i.id === id) || MOCK_USERS_ITEMS[0];

    if (!item) {
      return res(ctx.status(404), ctx.json({ success: false, message: 'Item not found' }));
    }

    return res(ctx.status(200), ctx.json({ success: true, data: item }));
  }),

  // Create endpoint
  rest.post(`${API_BASE}/users`, async (req, res, ctx) => {
    const body = await req.json();
    const newItem = {
      id: `mock_users_${Date.now()}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return res(ctx.status(201), ctx.json({ success: true, data: newItem }));
  }),

  // Statistics endpoint
  rest.get(`${API_BASE}/users/statistics`, (req, res, ctx) => {
    return res(ctx.status(200), ctx.json({ success: true, data: MOCK_USERS_STATS }));
  }),
];
