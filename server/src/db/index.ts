import { neon } from '@neondatabase/serverless';
import dotenv from 'dotenv';

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.warn('⚠️ DATABASE_URL not set. Database features will be disabled.');
}

export const sql = DATABASE_URL ? neon(DATABASE_URL) : null;

export async function testConnection(): Promise<boolean> {
  if (!sql) {
    console.log('📦 Running in demo mode (no database)');
    return false;
  }

  try {
    const result = await sql`SELECT NOW() as current_time`;
    console.log('✅ Database connected:', result[0].current_time);
    return true;
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    return false;
  }
}

export async function initializeDatabase(): Promise<void> {
  if (!sql) return;

  try {
    // Create translations table
    await sql`
      CREATE TABLE IF NOT EXISTS translations (
        id SERIAL PRIMARY KEY,
        corporate_bs TEXT NOT NULL,
        honest_translation TEXT NOT NULL,
        category VARCHAR(50) DEFAULT 'general',
        upvotes INTEGER DEFAULT 0,
        downvotes INTEGER DEFAULT 0,
        created_at TIMESTAMP DEFAULT NOW(),
        is_featured BOOLEAN DEFAULT false
      )
    `;

    // Create votes table for tracking user votes
    await sql`
      CREATE TABLE IF NOT EXISTS votes (
        id SERIAL PRIMARY KEY,
        translation_id INTEGER REFERENCES translations(id) ON DELETE CASCADE,
        vote_type VARCHAR(10) NOT NULL CHECK (vote_type IN ('up', 'down')),
        voter_hash VARCHAR(64) NOT NULL,
        created_at TIMESTAMP DEFAULT NOW(),
        UNIQUE(translation_id, voter_hash)
      )
    `;

    // Create submissions table for user-submitted translations
    await sql`
      CREATE TABLE IF NOT EXISTS submissions (
        id SERIAL PRIMARY KEY,
        corporate_bs TEXT NOT NULL,
        honest_translation TEXT NOT NULL,
        submitter_hash VARCHAR(64),
        status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
        created_at TIMESTAMP DEFAULT NOW()
      )
    `;

    console.log('✅ Database tables initialized');
  } catch (error) {
    console.error('❌ Failed to initialize database:', error);
  }
}
