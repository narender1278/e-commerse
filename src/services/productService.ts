// src/services/productService.ts
// Simulates a REST API layer (e.g. calls to a Django backend) using mock data
// and artificial network delay, so the component layer behaves exactly as it
// would against a real endpoint.

import { Product, ProductFilter } from "../interfaces/Product";

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Wireless Mechanical Keyboard",
    description: "Hot-swappable switches, 75% layout, USB-C.",
    price: 89.99,
    category: "Electronics",
    imageUrl: "https://picsum.photos/seed/keyboard/400/300",
    rating: 4.6,
    stock: 24,
  },
  {
    id: 2,
    name: "Noise Cancelling Headphones",
    description: "Over-ear, 30-hour battery, Bluetooth 5.2.",
    price: 149.5,
    category: "Electronics",
    imageUrl: "https://picsum.photos/seed/headphones/400/300",
    rating: 4.8,
    stock: 12,
  },
  {
    id: 3,
    name: "Canvas Backpack",
    description: "Water-resistant, 20L, laptop sleeve up to 15in.",
    price: 45.0,
    category: "Accessories",
    imageUrl: "https://picsum.photos/seed/backpack/400/300",
    rating: 4.3,
    stock: 40,
  },
  {
    id: 4,
    name: "Stainless Steel Water Bottle",
    description: "Insulated, keeps drinks cold for 24 hours.",
    price: 19.99,
    category: "Accessories",
    imageUrl: "https://picsum.photos/seed/bottle/400/300",
    rating: 4.5,
    stock: 100,
  },
  {
    id: 5,
    name: "Smart Fitness Watch",
    description: "Heart-rate tracking, GPS, 7-day battery.",
    price: 129.0,
    category: "Wearables",
    imageUrl: "https://picsum.photos/seed/watch/400/300",
    rating: 4.4,
    stock: 8,
  },
  {
    id: 6,
    name: "Ergonomic Office Chair",
    description: "Adjustable lumbar support, mesh back.",
    price: 210.0,
    category: "Furniture",
    imageUrl: "https://picsum.photos/seed/chair/400/300",
    rating: 4.7,
    stock: 5,
  },
];

const SIMULATED_LATENCY_MS = 400;

function delay<T>(value: T, ms: number = SIMULATED_LATENCY_MS): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export const productService = {
  /** GET /api/products */
  async getAll(): Promise<Product[]> {
    return delay([...MOCK_PRODUCTS]);
  },

  /** GET /api/products/:id */
  async getById(id: number): Promise<Product | undefined> {
    const found = MOCK_PRODUCTS.find((p) => p.id === id);
    return delay(found);
  },

  /** GET /api/products?category=&minPrice=&maxPrice=&search= */
  async search(filter: ProductFilter): Promise<Product[]> {
    let results = [...MOCK_PRODUCTS];

    if (filter.category) {
      results = results.filter((p) => p.category === filter.category);
    }
    if (filter.minPrice !== undefined) {
      results = results.filter((p) => p.price >= filter.minPrice!);
    }
    if (filter.maxPrice !== undefined) {
      results = results.filter((p) => p.price <= filter.maxPrice!);
    }
    if (filter.searchTerm) {
      const term = filter.searchTerm.toLowerCase();
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.description.toLowerCase().includes(term)
      );
    }

    return delay(results);
  },

  /** GET /api/products/categories */
  async getCategories(): Promise<string[]> {
    const categories = Array.from(new Set(MOCK_PRODUCTS.map((p) => p.category)));
    return delay(categories);
  },
};
