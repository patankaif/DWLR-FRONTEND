import { useMemo, useRef, useState, useEffect } from "react";

type Role = "user" | "assistant" | "system";
interface Message { role: Role; content: string }

// Backend AI endpoint (proxied via Vite to our Node backend)
const BACKEND_AI_URL = "/api/ai/chat";

export default function AI() {
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: "assistant", 
      content: "Hi! I'm your water level assistant. Ask me about water levels, seasonal trends, or safety precautions for any location in India." 
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const canSend = useMemo(() => input.trim().length > 0 && !loading, [input, loading]);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  // Utility to call our backend AI
  async function getBackendAIResponse(history: Message[]) {
    const payload = {
      messages: history.map(m => ({ role: m.role, content: m.content }))
    };
    const res = await fetch(BACKEND_AI_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || `Request failed with status ${res.status}`);
    }
    const data = await res.json();
    return (data.message as string) || "I couldn't generate a response right now.";
  }

  async function send() {
    if (!canSend) return;
    
    const prompt = input.trim();
    setInput("");
    setError(null);
    
    // Add user message immediately for better UX
    const userMessage: Message = { role: "user", content: prompt };
    const nextMessages = [...messages, userMessage];
    setMessages(nextMessages);
    setLoading(true);
    
    try {
      // Call backend AI endpoint with full conversation
      const answer = await getBackendAIResponse([
        { role: 'system', content: 'You are a helpful assistant for DWLR (Department of Water Level Resources) in India. Your expertise includes water levels, seasonal patterns, safety measures, and water resource management.' },
        ...nextMessages,
      ]);
      
      // Add assistant's response to messages
      setMessages(prev => [...prev, { role: "assistant", content: answer }]);
      
    } catch (err) {
      console.error("Error calling backend AI:", err);
      const errorMessage = err instanceof Error ? err.message : "An unknown error occurred";
      setError(`Failed to get response: ${errorMessage}`);
      
      // Add a friendly fallback message
      setMessages(prev => [...prev, { 
        role: "assistant", 
        content: `I'm having trouble connecting to the AI service (${errorMessage}). Please try your question again in a moment.` 
      }]);
    } finally {
      setLoading(false);
    }
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  }

  return (
    <div className="flex h-[calc(100vh-4rem)] flex-col">
      {/* Header */}
      <header className="">
        <div className="mx-auto max-w-5xl px-4 py-6">
          <h1 className="text-3xl font-extrabold tracking-tight">Water Level AI Assistant</h1>
          <p className="text-foreground/70">Get insights about water levels, seasonal trends, and safety information across India.</p>
        </div>
      </header>

      {/* Chat Container */}
      <div className="flex-1 overflow-hidden">
        <div
          ref={listRef}
          className="mx-auto h-full w-full max-w-5xl px-4 pb-24"
        >
          <div className="mx-auto max-w-3xl rounded-2xl border bg-white/70 p-4 shadow-sm backdrop-blur dark:bg-zinc-900/40">
          {messages.map((message, index) => (
            <div 
              key={index} 
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[80%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                  message.role === 'user'
                    ? 'bg-primary text-primary-foreground shadow-sm'
                    : 'bg-white/80 text-foreground border shadow-sm backdrop-blur dark:bg-zinc-950/40'
                }`}
              >
                {message.role === 'assistant' && (
                  <div className="mb-1 text-xs font-medium text-foreground/60">Assistant</div>
                )}
                <div className="whitespace-pre-wrap">
                  {message.content}
                </div>
              </div>
            </div>
          ))}
          </div>
          {loading && (
            <div className="mx-auto max-w-3xl">
              <div className="max-w-[80%] rounded-xl border bg-white/80 px-4 py-3 shadow-sm backdrop-blur">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 rounded-full bg-gray-300 animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
              </div>
            </div>
          )}
          
          {error && (
            <div className="mx-auto max-w-3xl rounded-xl border border-red-200 bg-red-50/80 p-4 text-sm text-red-700">
              <p className="font-medium">Error</p>
              <p>{error}</p>
            </div>
          )}
        </div>
      </div>

      {/* Input Area */}
      <div className="sticky bottom-0 z-50 border-t bg-white/80 p-4 backdrop-blur dark:bg-zinc-900/60">
        <div className="mx-auto max-w-5xl">
          <div className="flex items-end gap-2">
            <div className="relative z-50 flex-1">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Ask about water levels in Mumbai, monsoon safety, etc."
                className="w-full rounded-xl border px-4 py-3 pr-12 shadow-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-primary/40"
                autoFocus
                style={{ pointerEvents: 'auto', position: 'relative', zIndex: 50 }}
              />
              <button
                onClick={send}
                disabled={!canSend}
                className="absolute bottom-2 right-2 rounded-full p-1 text-foreground/50 hover:text-primary focus:outline-none disabled:opacity-50"
                type="button"
                aria-label="Send message"
              >
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-6 w-6" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" 
                  />
                </svg>
              </button>
            </div>
            <button
              onClick={send}
              disabled={!canSend}
              className="inline-flex items-center rounded-xl bg-primary px-4 py-2 font-medium text-primary-foreground shadow-sm transition hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-50"
              type="button"
            >
              Send
            </button>
          </div>
          <p className="mt-2 text-center text-xs text-foreground/60">
            The AI may occasionally generate incorrect information. Please verify critical information.
          </p>
        </div>
      </div>
    </div>
  );
}
