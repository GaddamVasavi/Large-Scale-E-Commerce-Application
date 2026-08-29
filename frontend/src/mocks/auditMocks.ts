/**
 * Mock Dataset and Testing Fixtures for Audit
 */

export const MOCK_AUDIT_ITEMS = Array.from({ length: 15 }, (_, index) => ({
  id: `mock_audit_${index + 1}`,
  name: `Sample Audit Entity ${index + 1}`,
  code: `REF-AUDIT-${1000 + index}`,
  slug: `sample-audit-entity-${index + 1}`,
  description: `High performance mock dataset representation for audit domain testing and prototyping.`,
  status: index % 4 === 0 ? 'PENDING' : 'ACTIVE',
  isActive: index % 5 !== 0,
  amount: Number((25.5 + index * 4.2).toFixed(2)),
  price: Number((49.99 + index * 12.0).toFixed(2)),
  createdAt: new Date(Date.now() - index * 86400000).toISOString(),
  updatedAt: new Date(Date.now() - index * 43200000).toISOString(),
}));

export const MOCK_AUDIT_STATS = {
  total: 1250,
  active: 1120,
  pending: 95,
  archived: 35,
  conversionRate: 4.85,
  averageValue: 84.50,
  updatedAt: new Date().toISOString(),
};
