/* Para conectar Supabase, reemplaza los valores por los datos de tu proyecto.
   En Supabase: Project Settings > API. Nunca coloques la service_role key aquí. */
window.EDUCSEX_SUPABASE = {
  url: "https://bmzuhowgzbackilcqdce.supabase.co",
  anonKey: "sb_publishable_I9wAq5ITpxbIKkfJ1m3lDA_zpSesudz"
};

const { createClient } = window.supabase;

window.supabaseClient = createClient(
  window.EDUCSEX_SUPABASE.url,
  window.EDUCSEX_SUPABASE.anonKey
);

console.log("Supabase conectado:", !!window.supabaseClient);
console.log("SE EJECUTÓ SUPABASE-CONFIG");

