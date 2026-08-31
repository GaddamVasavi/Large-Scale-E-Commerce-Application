export interface SearchableProduct {
  id: string;
  sku: string;
  title: string;
  description: string;
  category: string;
  brand: string;
  price: number;
  tags: string[];
  inStock: boolean;
  rating: number;
}

export interface SearchQueryParams {
  query?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  inStockOnly?: boolean;
  sortBy?: 'relevance' | 'price_asc' | 'price_desc' | 'rating';
  limit?: number;
  offset?: number;
}

export interface SearchQueryResult {
  total: number;
  items: SearchableProduct[];
  facets: {
    categories: Record<string, number>;
    brands: Record<string, number>;
    priceRanges: Record<string, number>;
  };
}

export class SearchIndexingService {
  private static indexedProducts: SearchableProduct[] = [
    {
      id: 'prod-1',
      sku: 'SKU-LAPTOP-PRO',
      title: 'Pro Developer Ultra Laptop 16-inch',
      description: 'High performance M3 processor with 32GB RAM and 1TB NVMe SSD',
      category: 'Electronics',
      brand: 'TechCorp',
      price: 249900,
      tags: ['laptop', 'developer', 'm3', 'apple'],
      inStock: true,
      rating: 4.9,
    },
    {
      id: 'prod-2',
      sku: 'SKU-PHONE-ULTRA',
      title: 'Galaxy Ultra 5G Smartphone',
      description: 'Flagship OLED 120Hz display with 200MP camera and stylus',
      category: 'Electronics',
      brand: 'Samsung',
      price: 119900,
      tags: ['phone', 'android', '5g', 'samsung'],
      inStock: true,
      rating: 4.8,
    },
    {
      id: 'prod-3',
      sku: 'SKU-HEADPHONES-NC',
      title: 'Active Noise Cancelling Wireless Headphones',
      description: 'Premium spatial audio with 40-hour battery life and quick charge',
      category: 'Audio',
      brand: 'Sony',
      price: 34900,
      tags: ['audio', 'wireless', 'bluetooth', 'sony'],
      inStock: true,
      rating: 4.7,
    },
  ];

  public static search(params: SearchQueryParams): SearchQueryResult {
    let filtered = [...this.indexedProducts];

    // Text match
    if (params.query) {
      const q = params.query.toLowerCase();
      filtered = filtered.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tags.some(t => t.toLowerCase().includes(q))
      );
    }

    // Filters
    if (params.category) {
      filtered = filtered.filter(p => p.category.toLowerCase() === params.category!.toLowerCase());
    }

    if (params.minPrice !== undefined) {
      filtered = filtered.filter(p => p.price >= params.minPrice!);
    }

    if (params.maxPrice !== undefined) {
      filtered = filtered.filter(p => p.price <= params.maxPrice!);
    }

    if (params.inStockOnly) {
      filtered = filtered.filter(p => p.inStock);
    }

    // Sorting
    if (params.sortBy === 'price_asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (params.sortBy === 'price_desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (params.sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating);
    }

    // Facet aggregation
    const categories: Record<string, number> = {};
    const brands: Record<string, number> = {};

    filtered.forEach(p => {
      categories[p.category] = (categories[p.category] || 0) + 1;
      brands[p.brand] = (brands[p.brand] || 0) + 1;
    });

    return {
      total: filtered.length,
      items: filtered.slice(params.offset || 0, (params.offset || 0) + (params.limit || 20)),
      facets: {
        categories,
        brands,
        priceRanges: {
          'under-500': filtered.filter(p => p.price < 50000).length,
          '500-1500': filtered.filter(p => p.price >= 50000 && p.price <= 150000).length,
          'above-1500': filtered.filter(p => p.price > 150000).length,
        },
      },
    };
  }
}
