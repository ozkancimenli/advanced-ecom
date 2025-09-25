import axios from "axios";
import type { Product } from "../types";

const api = axios.create({
  baseURL: "https://fakestoreapi.com",
});

export const queryKeys = {
  products: (category?: string) => ["products", category ?? "all"] as const,
  categories: ["categories"] as const,
};

export async function fetchCategories(): Promise<string[]> {
  const { data } = await api.get<string[]>("/products/categories");
  return data;
}

export async function fetchProducts(category?: string): Promise<Product[]> {
  const endpoint = category
    ? `/products/category/${encodeURIComponent(category)}`
    : "/products";
  const { data } = await api.get<Product[]>(endpoint);
  return data;
}
