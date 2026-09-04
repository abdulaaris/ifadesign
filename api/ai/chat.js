import { GoogleGenerativeAI } from "@google/generative-ai";

let cachedProducts = null;
let cachedKnowledge = null;
let lastCacheTime = 0;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

const rateLimits = new Map();

// Simple Smart Retrieval Function
function getRelevantRows(csvData, queryWords, isKnowledge = false) {
    if (!csvData || csvData.includes('<html')) return [];
    
    const rows = csvData.split('\n').filter(r => r.trim().length > 0);
    if (rows.length === 0) return [];
    
    // Always keep header
    const header = rows[0];
    
    if (queryWords.length === 0) return []; // No keywords to search

    const scored = rows.slice(1).map(row => {
        let score = 0;
        const lowerRow = row.toLowerCase();
        queryWords.forEach(w => {
            if (lowerRow.includes(w)) score += 1;
        });
        
        // Minor boost if row contains multiple words together (very basic)
        return { row, score };
    });
    
    // Get top 4 matches
    const matches = scored
        .filter(r => r.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 4)
        .map(r => r.row);
        
    if (matches.length > 0) return [header, ...matches];
    return [];
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  const now = Date.now();
  const limitWindow = 60 * 1000; 
  const maxRequests = 10;
  
  if (!rateLimits.has(ip)) {
    rateLimits.set(ip, { count: 1, firstRequest: now });
  } else {
    const data = rateLimits.get(ip);
    if (now - data.firstRequest > limitWindow) {
      rateLimits.set(ip, { count: 1, firstRequest: now });
    } else {
      if (data.count >= maxRequests) {
        return res.status(429).json({ error: 'Too many requests. Please wait.' });
      }
      data.count++;
    }
  }

  const { messages } = req.body;
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Invalid messages format' });
  }

  try {
    // 1. CACHE MANAGEMENT
    if (!cachedProducts || now - lastCacheTime > CACHE_TTL) {
      const sheetId = '1Bn7lxOxwotjnSMBwHRD8TcgBmWIfTrLGOc1HQwOLU00';
      
      const pRes = await fetch(`https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=Sheet1`);
      if (pRes.ok) cachedProducts = await pRes.text();

      const aiRes = await fetch(`https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?tqx=out:csv&sheet=AI_KNOWLEDGE`);
      if (aiRes.ok) cachedKnowledge = await aiRes.text();
      
      lastCacheTime = now;
    }

    // 2. SMART QUERY UNDERSTANDING & RETRIEVAL
    // Use last 2 user messages to understand follow-ups like "200?"
    const recentUserMessages = messages
        .filter(m => m.role === 'user')
        .slice(-2)
        .map(m => m.content)
        .join(' ');
        
    const queryWords = recentUserMessages
        .toLowerCase()
        .replace(/[^\w\s\u0C80-\u0CFF]/g, ' ') // Keep alphanumeric & Kannada
        .split(/\s+/)
        .filter(w => w.length > 2 || !isNaN(w)); // Keep words > 2 chars or numbers

    const relevantProducts = getRelevantRows(cachedProducts, queryWords);
    const relevantKnowledge = getRelevantRows(cachedKnowledge, queryWords, true);

    let contextText = "";
    if (relevantProducts.length > 0) {
        contextText += `--- RELEVANT PRODUCTS & PRICES ---\n${relevantProducts.join('\n')}\n\n`;
    }
    if (relevantKnowledge.length > 0) {
        contextText += `--- RELEVANT FAQs / KNOWLEDGE ---\n${relevantKnowledge.join('\n')}\n\n`;
    }

    if (!contextText) {
        contextText = "No specific pricing or knowledge retrieved for this query. Answer generally or ask them to contact WhatsApp if asking for prices.";
    }

    // 3. SHORT SYSTEM INSTRUCTION
    const systemInstruction = `You are i-Fa Design's friendly AI assistant.
Answer in the customer's language (Kannada/English/Kanglish).
Keep answers VERY SHORT (1-3 sentences).
Use ONLY the retrieved information below for prices and facts. Never guess prices.
If price/info isn't in the retrieved data, say you don't know and tell them to use the WhatsApp option.
Use ₹ for Indian prices.

RETRIEVED CONTEXT:
${contextText}`;

    // 4. GEMINI API CALL (Optimized configuration)
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ 
        model: "gemini-3.5-flash-lite",
        systemInstruction: systemInstruction 
    });

    // 5. COMPACT CONVERSATION HISTORY (Save tokens)
    // Send only the last 3 interactions to Gemini instead of the whole history
    const formattedMessages = messages.map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
    }));
    
    // Slice to keep context small
    const recentHistory = formattedMessages.slice(-4, -1);
    const latestMessage = formattedMessages[formattedMessages.length - 1].parts[0].text;

    const chat = model.startChat({
        history: recentHistory,
        generationConfig: {
            maxOutputTokens: 150, // Force short answers
        }
    });

    const result = await chat.sendMessage(latestMessage);
    const response = await result.response;
    const text = response.text();

    return res.status(200).json({ text });
  } catch (error) {
    console.error('AI Chat API Error:', error);
    return res.status(500).json({ error: 'Failed to process AI request' });
  }
}
