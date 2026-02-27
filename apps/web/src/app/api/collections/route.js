import { supabaseQuery } from "@/app/api/utils/supabase";

export async function GET() {
  try {
    const data = await supabaseQuery("collections");
    return Response.json(data);
  } catch (error) {
    console.error("Error fetching collections:", error);
    return Response.json(
      { error: "Failed to fetch collections" },
      { status: 500 },
    );
  }
}
