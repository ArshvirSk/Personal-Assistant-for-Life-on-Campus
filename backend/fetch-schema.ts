import { supabaseAdmin } from "./src/config/database";

async function fetchSchema() {
  const { data, error } = await supabaseAdmin.rpc("exec_sql", {
    sql: `
        SELECT column_name, data_type, is_nullable
        FROM information_schema.columns
        WHERE table_name = 'users';
      `,
  });
  console.log(data, error);
}

fetchSchema();
