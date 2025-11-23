import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testConnection, initializeDatabase } from './db/index.js';
import translationsRouter from './routes/translations.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Routes
app.use('/api/translations', translationsRouter);

// Start server
async function start() {
  // Test database connection
  await testConnection();
  await initializeDatabase();

  app.listen(PORT, () => {
    console.log(`🚀 Decodify server running on port ${PORT}`);
    console.log(`📍 Health check: http://localhost:${PORT}/health`);
  });
}

start();
