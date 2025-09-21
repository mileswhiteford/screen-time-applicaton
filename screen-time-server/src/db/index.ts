import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import * as schema from './schema';
import 'dotenv/config';

// Create the connection
const connectionString = process.env.DATABASE_URL!;
console.log('Database connection string:', connectionString); // Add this line
const client = postgres(connectionString);

// Create the drizzle instance
export const db = drizzle(client, { schema });

// Export the client for migrations
export const migrationClient = client;

// Export schema for type inference
export * from './schema';