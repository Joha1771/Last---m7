import { createClient } from "@/lib/supabase/server";
import { Product } from "@/types";

export async function getProducts(category?: string): Promise<Product[]> {
  const supabase = await createClient();

  let query = supabase.from("products").select("*").order("name");

  if (category) {
    query = query.eq("category", category);
  }

  const { data, error } = await query;

  if (error) {
    console.error("Error fetching products:", error);
    return [];
  }

  return data as Product[];
}

export async function getProductById(id: string): Promise<Product | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("id", Number(id))
    .single();

  if (error) {
    console.error("Error fetching product:", error);
    return null;
  }

  return data as Product;
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("is_hit", true)
    .limit(limit);

  if (error || !data?.length) {
    // fallback: just get first N products
    const { data: all } = await supabase
      .from("products")
      .select("*")
      .limit(limit);
    return (all as Product[]) ?? [];
  }

  return data as Product[];
}

export async function searchProducts(query: string): Promise<Product[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("products")
    .select("*")
    .ilike("name", `%${query}%`);

  if (error) {
    console.error("Error searching products:", error);
    return [];
  }

  return data as Product[];
}

export async function getDistinctCategories(): Promise<string[]> {
  const supabase = await createClient();

  const { data, error } = await supabase.from("products").select("category");

  if (error || !data) return [];

  return [...new Set(data.map((p) => p.category as string))].sort();
}
