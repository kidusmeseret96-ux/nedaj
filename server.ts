import express from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());

const apiKey = process.env.GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

// API route for NedajBot AI Assistant
app.post('/api/chat', async (req, res) => {
  try {
    const { messages, stationContext } = req.body;
    
    if (!apiKey) {
      return res.status(500).json({ error: 'GEMINI_API_KEY is not configured on the server.' });
    }

    const systemInstruction = `You are NedajBot, an intelligent, friendly AI assistant for "Nedaj" (ነዳጅ), a real-time crowdsourced gas station tracker for Adama City (Nazareth), Ethiopia.
You help drivers find available petrol/diesel, check queue lengths, give advice on which stations in Adama (Bole, Stadium, Qqa, Taiwan, Bus Station, etc.) currently have fuel, and offer tips on fuel saving and driving in Adama.
You can respond in English or Amharic (or both if requested), with local context about Adama landmarks, Ethiopian fuel prices, and community updates.
Current Gas Stations Data Context:
${JSON.stringify(stationContext || [], null, 2)}`;

    const chatHistory = (messages || []).map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.text }]
    }));

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        { role: 'user', parts: [{ text: systemInstruction }] },
        ...chatHistory
      ],
      config: {
        temperature: 0.7,
        maxOutputTokens: 800,
      }
    });

    const reply = response.text || "I couldn't process that right now. Please try again.";
    res.json({ reply });
  } catch (error: any) {
    console.error('Gemini chat error:', error);
    res.status(500).json({ error: error.message || 'Internal server error' });
  }
});

// Vite middleware in dev mode
async function setupServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Nedaj server running on http://localhost:${PORT}`);
  });
}

setupServer();
