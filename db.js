// // import dotenv from "dotenv";
// // import pkg from "pg";

// // dotenv.config();

// // const { Pool } = pkg;

// // export const pool = new Pool({
// //   host: process.env.DB_HOST,
// //   user: process.env.DB_USER,
// //   password: process.env.DB_PASSWORD,
// //   database: process.env.DB_NAME,
// //   port: process.env.DB_PORT || 5432,
// //   ssl: process.env.DB_SSL === "true" ? { rejectUnauthorized: false } : false,
// // });

// // pool.connect()
// //   .then(() => console.log("✅ Connected to PostgreSQL Database"))
// //   .catch(err => console.error("❌ Database Connection Failed!", err.message));

// import dotenv from "dotenv";
// import pkg from "pg";

// dotenv.config();

// const { Pool } = pkg;

// export const pool = new Pool({
//   connectionString: process.env.DATABASE_URL,
//   ssl: {
//     rejectUnauthorized: false
//   }
// });

// pool.connect()
//   .then(() => console.log("✅ Connected to Supabase PostgreSQL"))
//   .catch(err => console.error("❌ Database Connection Failed!", err.message));

import postgres from "postgres";
import dotenv from "dotenv";

dotenv.config();

const sql = postgres(process.env.DATABASE_URL, {
  ssl: "require"
});

(async () => {
  try {
    await sql`SELECT 1`;
    console.log("✅ Supabase DB Connected");
  } catch (err) {
    console.error("❌ DB Connection Error:", err.message);
  }
})();

export default sql;