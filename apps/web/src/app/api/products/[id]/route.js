import { supabaseQuery } from "@/app/api/utils/supabase";

export async function GET(request, { params }) {
  try {
    const { id } = params;

    const data = await supabaseQuery("products", {
      filters: { id },
      single: true,
    });

    if (!data) {
      return Response.json({ error: "Product not found" }, { status: 404 });
    }

    return Response.json(data);
  } catch (error) {
    console.error("Error fetching product:", error);
    return Response.json({ error: "Failed to fetch product" }, { status: 500 });
  }
}
