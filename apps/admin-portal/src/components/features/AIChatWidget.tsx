'use client';
import { useState } from 'react';
import { Sparkles, X, Send, Bot } from 'lucide-react';

export default function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: 'user'|'bot', text: string}[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;
    
    const userMsg = input;
    // Optimistic Update
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userMsg })
      });
      
      const data = await res.json();
      
      setMessages(prev => [...prev, { role: 'bot', text: data.reply || "Sorry, I encountered an error." }]);
    } catch {
      setMessages(prev => [...prev, { role: 'bot', text: "Network error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      {/* Trigger Button */}
      {!isOpen && (
        <button 
          className="size-14 rounded-full bg-[#1b180d] text-[#edbc1d] shadow-2xl hover:scale-110 transition-transform flex items-center justify-center border-2 border-[#edbc1d]" 
          onClick={() => setIsOpen(true)}
        >
          <Sparkles size={24} className="animate-pulse" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-[350px] max-h-[600px] h-[500px] bg-white rounded-2xl shadow-2xl border border-[#e7e2cf] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10 duration-200">
          {/* Header */}
          <div className="p-4 bg-[#1b180d] flex justify-between items-center shrink-0">
            <div className="flex items-center gap-3">
              <div className="size-10 rounded-full bg-[#edbc1d] flex items-center justify-center text-[#1b180d] shadow-lg shadow-[#edbc1d]/20 relative">
                 <Bot size={24} />
                 <div className="absolute -bottom-0.5 -right-0.5 size-3 bg-green-500 border-2 border-[#1b180d] rounded-full"></div>
              </div>
              <div>
                <h3 className="font-serif font-bold text-lg text-[#fcfbf8]">LuxeAura AI</h3>
                <p className="text-[10px] uppercase tracking-wider text-[#edbc1d]">Assistant</p>
              </div>
            </div>
            <button 
              className="size-8 rounded-full hover:bg-white/10 flex items-center justify-center text-[#9a884c] hover:text-white transition-colors" 
              onClick={() => setIsOpen(false)}
            >
              <X size={18} />
            </button>
          </div>
          
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#fcfbf8]">
            {messages.length === 0 && (
              <div className="text-center mt-10 space-y-4">
                <div className="size-16 bg-[#f3f0e7] rounded-full flex items-center justify-center mx-auto text-[#edbc1d]">
                    <Sparkles size={32} />
                </div>
                <div>
                    <p className="text-[#1b180d] font-bold">Hello!</p>
                    <p className="text-xs text-[#9a884c]">How can I help you today?</p>
                </div>
                <div className="flex flex-col gap-2 px-4">
                  <button className="px-3 py-2 text-xs bg-white border border-[#e7e2cf] rounded-xl hover:border-[#edbc1d] hover:text-[#edbc1d] transition-colors text-[#555]" onClick={() => setInput("Is Dr. Somchai free?")}>
                    Is Dr. Somchai free?
                  </button>
                  <button className="px-3 py-2 text-xs bg-white border border-[#e7e2cf] rounded-xl hover:border-[#edbc1d] hover:text-[#edbc1d] transition-colors text-[#555]" onClick={() => setInput("Book a consultation")}>
                    Book a consultation
                  </button>
                </div>
              </div>
            )}
            
            {messages.map((m, i) => (
              <div key={i} className={`flex w-full ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                    m.role === 'user' 
                    ? 'bg-[#1b180d] text-white rounded-br-none' 
                    : 'bg-white border border-[#e7e2cf] text-[#1b180d] rounded-bl-none shadow-sm'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            
            {loading && (
              <div className="flex justify-start">
                 <div className="bg-white border border-[#e7e2cf] p-3 rounded-2xl rounded-bl-none shadow-sm flex gap-1">
                    <span className="size-1.5 bg-[#9a884c] rounded-full animate-bounce"></span>
                    <span className="size-1.5 bg-[#9a884c] rounded-full animate-bounce delay-75"></span>
                    <span className="size-1.5 bg-[#9a884c] rounded-full animate-bounce delay-150"></span>
                 </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-3 bg-white border-t border-[#e7e2cf]">
             <form className="flex gap-2" onSubmit={(e) => { e.preventDefault(); sendMessage(); }}>
               <input 
                 className="flex-1 bg-[#f8f5ee] border border-[#e7e2cf] rounded-xl px-4 py-2 text-sm text-[#1b180d] placeholder:text-[#9a884c]/50 focus:outline-none focus:border-[#edbc1d] transition-colors" 
                 value={input}
                 onChange={e => setInput(e.target.value)}
                 placeholder="Ask anything..."
               />
               <button 
                type="submit" 
                className="size-10 bg-[#edbc1d] text-[#1b180d] rounded-xl flex items-center justify-center hover:bg-[#d4a81a] transition-colors shadow-lg shadow-[#edbc1d]/20 disabled:opacity-50 disabled:cursor-not-allowed" 
                disabled={loading || !input.trim()}
               >
                 <Send size={18} />
               </button>
             </form>
          </div>
        </div>
      )}
    </div>
  );
}
