import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import chatHandler from './api/ai/chat.js';
import adminHandler from './api/admin/ai.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(__dirname));

// Simulate Vercel API routes
app.all('/api/ai/chat', async (req, res) => {
  try {
    await chatHandler(req, res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.all('/api/admin/ai', async (req, res) => {
  try {
    await adminHandler(req, res);
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
});

// Vercel rewrite rule for /admin/ai
app.all('/admin/ai', async (req, res) => {
  try {
    await adminHandler(req, res);
  } catch (err) {
    console.error(err);
    res.status(500).send('Internal Server Error');
  }
});

app.listen(port, () => {
  console.log(`\n🚀 Local development server running at:`);
  console.log(`➡️  http://localhost:${port}`);
  console.log(`\nNote: Make sure to set GEMINI_API_KEY and ADMIN_PASSWORD in your .env file.\n`);
});
