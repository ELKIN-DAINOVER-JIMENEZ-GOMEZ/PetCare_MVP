import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

const supabaseUrl = import.meta.env["VITE_SUPABASE_URL"];
const supabaseKey = import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"];

if (!supabaseUrl || !supabaseKey) {
  throw new Error(
    "Falta configurar las variables de entorno de Supabase."
  );
}

export const supabase = createClient<Database>(
  supabaseUrl,
  supabaseKey
);