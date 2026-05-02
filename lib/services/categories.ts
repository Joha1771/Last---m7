import { createClient } from "@/lib/supabase/server";

export async function getCategories(): Promise<string[]> {
  const supabase = await createClient();

  const { data, error } = await supabase.from("products").select("category");

  if (error || !data) return [];

  return [...new Set(data.map((p) => p.category as string))].sort();
}
