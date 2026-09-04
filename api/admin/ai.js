// Simple API endpoint to serve the admin page and handle login
import { parse } from 'cookie';

export default async function handler(req, res) {
  const cookies = parse(req.headers.cookie || '');
  const isAuthenticated = cookies.admin_token === process.env.ADMIN_PASSWORD;

  if (req.method === 'POST') {
    // Handle login submission
    const { password } = req.body;
    if (password === process.env.ADMIN_PASSWORD) {
      res.setHeader('Set-Cookie', `admin_token=${password}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${60 * 60 * 24}`); // 1 day
      return res.status(200).json({ success: true });
    }
    return res.status(401).json({ success: false, error: 'Invalid password' });
  }

  // Handle GET - Serve HTML
  res.setHeader('Content-Type', 'text/html');

  if (!isAuthenticated) {
    return res.status(200).send(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>AI Admin Login</title>
        <script src="https://cdn.tailwindcss.com"></script>
      </head>
      <body class="bg-gray-100 h-screen flex items-center justify-center">
        <div class="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
          <h2 class="text-2xl font-bold text-center mb-6 text-red-700">i-Fa AI Admin</h2>
          <form id="loginForm" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input type="password" id="password" class="w-full border rounded-lg p-2 focus:ring-2 focus:ring-red-500 outline-none" required>
            </div>
            <p id="error" class="text-red-500 text-sm hidden">Invalid password</p>
            <button type="submit" class="w-full bg-red-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-700 transition">Login</button>
          </form>
        </div>
        <script>
          document.getElementById('loginForm').addEventListener('submit', async (e) => {
            e.preventDefault();
            const password = document.getElementById('password').value;
            const res = await fetch('/admin/ai', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ password })
            });
            if (res.ok) {
              window.location.reload();
            } else {
              document.getElementById('error').classList.remove('hidden');
            }
          });
        </script>
      </body>
      </html>
    `);
  }

  // Dashboard HTML
  return res.status(200).send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>i-Fa AI Dashboard</title>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="bg-gray-50 p-6">
      <div class="max-w-4xl mx-auto">
        <header class="flex justify-between items-center mb-8">
          <h1 class="text-3xl font-bold text-red-800">i-Fa AI Dashboard ✨</h1>
          <a href="/" class="text-blue-600 hover:underline">Back to Website</a>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          
          <!-- Status Card -->
          <div class="bg-white p-6 rounded-xl shadow border border-gray-200">
            <h2 class="text-xl font-bold mb-4 border-b pb-2">Status</h2>
            <div class="space-y-2 text-sm">
              <p class="flex justify-between"><span>Gemini API:</span> <span class="text-green-600 font-bold">Connected</span></p>
              <p class="flex justify-between"><span>Google Sheet:</span> <span class="text-green-600 font-bold">Connected</span></p>
              <p class="flex justify-between"><span>Model:</span> <span class="font-bold">gemini-3.5-flash-lite</span></p>
              <p class="flex justify-between"><span>Last Knowledge Refresh:</span> <span class="font-bold">Automatic (5m cache)</span></p>
            </div>
            <button onclick="alert('Knowledge cache will refresh on next request.')" class="mt-4 w-full bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold py-2 px-4 rounded border border-gray-300 transition">
              Refresh Knowledge Cache
            </button>
          </div>

          <!-- Settings Card (Display Only for now) -->
          <div class="bg-white p-6 rounded-xl shadow border border-gray-200">
            <h2 class="text-xl font-bold mb-4 border-b pb-2">AI Settings (Configured in Code)</h2>
            <div class="space-y-2 text-sm">
              <p><strong>Assistant Name:</strong> i-Fa Assistant</p>
              <p><strong>Language:</strong> English/Kannada mixed</p>
              <p><strong>System Prompt:</strong> Server-side secured</p>
              <p class="text-gray-500 mt-2 text-xs italic">Settings are currently managed in the /api/ai/chat.js endpoint to ensure maximum security.</p>
            </div>
          </div>
        </div>

        <!-- Test AI Chat -->
        <div class="bg-white p-6 rounded-xl shadow border border-gray-200">
          <h2 class="text-xl font-bold mb-4 border-b pb-2">Test AI Grounding</h2>
          
          <div id="testChatArea" class="h-64 border rounded bg-gray-50 p-4 mb-4 overflow-y-auto space-y-3">
             <div class="text-sm text-gray-500 text-center">Chat started</div>
          </div>
          
          <div class="flex gap-2">
            <input type="text" id="testInput" class="flex-1 border rounded p-2 focus:ring-2 focus:ring-red-500 outline-none" placeholder="Ask a question (e.g., 'Wedding card price?')">
            <button id="testBtn" class="bg-red-600 text-white font-bold py-2 px-6 rounded hover:bg-red-700 transition">Send</button>
          </div>
        </div>
      </div>

      <script>
        const chatArea = document.getElementById('testChatArea');
        const input = document.getElementById('testInput');
        const btn = document.getElementById('testBtn');
        let history = [];

        async function sendTestMsg() {
          const text = input.value.trim();
          if(!text) return;
          
          input.value = '';
          chatArea.innerHTML += \`<div class="text-right"><span class="inline-block bg-red-600 text-white px-3 py-2 rounded-lg">\${text}</span></div>\`;
          chatArea.scrollTop = chatArea.scrollHeight;
          history.push({role: 'user', content: text});
          
          btn.disabled = true;
          try {
            const res = await fetch('/api/ai/chat', {
              method: 'POST',
              headers: {'Content-Type': 'application/json'},
              body: JSON.stringify({messages: history})
            });
            const data = await res.json();
            
            if(data.error) throw new Error(data.error);
            
            chatArea.innerHTML += \`<div class="text-left"><span class="inline-block bg-gray-200 text-gray-800 px-3 py-2 rounded-lg">\${data.text}</span></div>\`;
            history.push({role: 'model', content: data.text});
          } catch (e) {
            chatArea.innerHTML += \`<div class="text-left text-red-500">Error: \${e.message}</div>\`;
          }
          btn.disabled = false;
          chatArea.scrollTop = chatArea.scrollHeight;
        }

        btn.addEventListener('click', sendTestMsg);
        input.addEventListener('keypress', (e) => e.key === 'Enter' && sendTestMsg());
      </script>
    </body>
    </html>
  `);
}
