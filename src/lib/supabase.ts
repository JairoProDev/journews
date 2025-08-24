import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
const supabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const supabaseService = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

export function getSupabaseBrowser() {
  if (!supabaseUrl || !supabaseAnon) return null;
  return createClient(supabaseUrl, supabaseAnon);
}

export function getSupabaseServer() {
  if (!supabaseUrl || !supabaseService) return null;
  return createClient(supabaseUrl, supabaseService);
}

export function getPublicFileUrl(bucket: string, path: string) {
  if (!supabaseUrl) return null;
  return `${supabaseUrl}/storage/v1/object/public/${bucket}/${path}`;
}


