import {defineConfig} from "drizzle-kit"
export default defineConfig(
    {
        schema: "./src/db/schema/index.ts", 
        out: "./src/db/drizzle",
        dialect: "postgresql",
        dbCredentials: {
            host: "localhost",
            port: 5432,
            user: "default",
            password: "password",
            database: "screen_time_db",
            ssl: false
        }
    }
)
