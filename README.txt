TOTAL FOOTBALL MANAGER — AI INTEGRATION

Files:
- total-football-manager-ai.html: your original game with AI assistant added.
- server.js: local backend proxy; API keys remain server-side.

REQUIREMENTS
- Node.js 18+
- API key from OpenAI (or an OpenAI-compatible provider) OR Anthropic.
- API usage is billed separately by the provider. There is no unlimited API usage.

WINDOWS SETUP
1. Extract all files into one folder.
2. Open PowerShell in that folder.
3. For OpenAI-compatible:
   $env:OPENAI_API_KEY="YOUR_KEY"
   $env:OPENAI_MODEL="gpt-4.1-mini"
   For a compatible gateway, optionally set:
   $env:OPENAI_BASE_URL="https://your-provider.example/v1"
4. OR for Claude:
   $env:ANTHROPIC_API_KEY="YOUR_KEY"
   $env:ANTHROPIC_MODEL="claude-sonnet-4-5"
5. Run: node server.js
6. Open http://localhost:3000 in your browser.

In the game, choose the provider and assistant mode, then send a message.
The API key is never entered in the HTML. Do not share your key.

FEATURES
- Live snapshot of manager, date, league, competitions, squad, tactics, fixture, match, shortlist and recent history.
- Press conference roleplay, fictional in-universe news, transfer negotiation roleplay and match commentary.
- Provider selection: OpenAI-compatible or Anthropic; model/base URL can be overridden in the UI.

PERMISSIONS
You selected CHAT ONLY. The AI can discuss and recommend game actions but cannot execute them or modify the save. Your requested "AI-controlled game actions" feature is therefore not enabled; it conflicts with chat-only permission. We can add an approval-based action system later if you choose.

SAVE PRESERVATION
The original game logic, localStorage key tfm_jack_save_v2, career data, save/export/import functions and existing buttons are retained. The AI only reads a career snapshot and does not write to the save.
