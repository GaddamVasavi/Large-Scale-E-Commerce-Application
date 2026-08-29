-- Enterprise Performance Optimizations & Materialized Views

-- 1. Full Text Search GIN Indexes
CREATE INDEX IF NOT EXISTS idx_products_search_gin ON "Product" USING gin(to_tsvector('english', name || ' ' || description));
CREATE INDEX IF NOT EXISTS idx_categories_search_gin ON "Category" USING gin(to_tsvector('english', name || ' ' || coalesce(description, '')));

-- 2. High Concurrency Foreign Key Composite Indexes
CREATE INDEX IF NOT EXISTS idx_orders_user_status ON "Order" (userId, status, placedAt DESC);
CREATE INDEX IF NOT EXISTS idx_order_items_product ON "OrderItem" (productId, orderId);
CREATE INDEX IF NOT EXISTS idx_inventory_product_warehouse ON "InventoryItem" (productId, warehouseId);
CREATE INDEX IF NOT EXISTS idx_reviews_product_approved ON "Review" (productId, isApproved, rating);
CREATE INDEX IF NOT EXISTS idx_cart_user_product ON "CartItem" (userId, productId);
CREATE INDEX IF NOT EXISTS idx_wishlist_user_product ON "WishlistItem" (userId, productId);
CREATE INDEX IF NOT EXISTS idx_audit_user_action ON "AuditLog" (userId, action, createdAt DESC);

-- 3. Sales Analytics Materialized View
CREATE MATERIALIZED VIEW IF NOT EXISTS mv_daily_sales_analytics AS
SELECT 
    date_trunc('day', placedAt) AS sale_date,
    count(id) AS total_orders,
    sum(totalAmount) AS total_revenue,
    avg(totalAmount) AS average_order_value,
    sum(discountAmount) AS total_discounts
FROM "Order"
WHERE status NOT IN ('CANCELLED', 'REFUNDED')
GROUP BY 1
ORDER BY 1 DESC;

-- Refresh Trigger Function
CREATE OR REPLACE FUNCTION refresh_sales_analytics()
RETURNS trigger AS $$
BEGIN
    REFRESH MATERIALIZED VIEW CONCURRENTLY mv_daily_sales_analytics;
    RETURN NULL;
END;
$$ LANGUAGE plpgsql;
