// Supabase REST API client using native fetch
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.warn(
    "Missing Supabase environment variables. Please set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY",
  );
}

export async function supabaseQuery(table, options = {}) {
  const { select = "*", filters = {}, single = false } = options;

  let url = `${supabaseUrl}/rest/v1/${table}?select=${select}`;

  // Add filters to URL
  Object.entries(filters).forEach(([key, value]) => {
    url += `&${key}=eq.${value}`;
  });

  const response = await fetch(url, {
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Supabase query failed: ${response.statusText}`);
  }

  const data = await response.json();

  if (single) {
    return data[0] || null;
  }

  return data;
}

export async function supabaseInsert(table, data) {
  const url = `${supabaseUrl}/rest/v1/${table}`;

  const response = await fetch(url, {
    method: "POST",
    headers: {
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      "Content-Type": "application/json",
      Prefer: "return=representation",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error(`Supabase insert failed: ${response.statusText}`);
  }

  return await response.json();
}
