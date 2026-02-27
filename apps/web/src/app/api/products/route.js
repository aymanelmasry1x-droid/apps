import { supabaseQuery } from "@/app/api/utils/supabase";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category");
    const collection = searchParams.get("collection");

    const filters = {};
    if (category && category !== "All") {
      filters.category = category;
    }
    if (collection && collection !== "All") {
      filters.collection = collection;
    }

    const data = await supabaseQuery("products", { filters });

    return Response.json(data);
  } catch (error) {
    console.error("Error fetching products:", error);
    return Response.json(
      { error: "Failed to fetch products" },
      { status: 500 },
    );
  }
}
