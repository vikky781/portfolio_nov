"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    const handleCustomOpen = () => setOpen(true);
    
    document.addEventListener("keydown", down);
    window.addEventListener("open-command-palette", handleCustomOpen);
    
    return () => {
      document.removeEventListener("keydown", down);
      window.removeEventListener("open-command-palette", handleCustomOpen);
    };
  }, []);

  const simulateAiResponse = () => {
    setIsTyping(true);
    setAiResponse("");
    const responseText = "I am Vikhyat's autonomous agent. He is a second-year CS undergrad at IIIT Sri City building production-grade agentic systems. He specializes in RAG pipelines, LangGraph, and full-stack deployment.";
    
    let i = 0;
    const interval = setInterval(() => {
      setAiResponse(responseText.substring(0, i));
      i++;
      if (i > responseText.length) {
        clearInterval(interval);
        setIsTyping(false);
      }
    }, 20);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && query.trim() !== "") {
      e.preventDefault();
      simulateAiResponse();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-[20vh] sm:pt-[25vh]">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-neutral-950/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-xl mx-4 bg-[#0d0d0d] border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden"
          >
            <div className="flex items-center px-4 border-b border-neutral-800">
              <svg className="w-5 h-5 text-neutral-500 mr-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                autoFocus
                placeholder="Ask my AI agent a question..."
                className="w-full bg-transparent py-4 text-neutral-200 placeholder-neutral-500 focus:outline-none font-mono text-sm"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
              />
              <div className="text-[10px] font-mono text-neutral-600 bg-neutral-900 px-2 py-1 rounded border border-neutral-800">
                ↵
              </div>
            </div>

            <div className="p-4 min-h-[120px] max-h-[300px] overflow-y-auto">
              {!aiResponse && !isTyping ? (
                <div className="text-xs font-mono text-neutral-500 flex flex-col gap-2">
                  <p>Try asking:</p>
                  <button onClick={() => { setQuery("Who is Vikhyat?"); simulateAiResponse(); }} className="text-left text-neutral-400 hover:text-blue-400 transition-colors block w-fit">→ Who is Vikhyat?</button>
                </div>
              ) : (
                <div className="text-sm font-mono leading-relaxed text-neutral-300">
                  <span className="text-blue-400 mr-2">Agent:</span>
                  {aiResponse}
                  {isTyping && <span className="inline-block w-2 h-4 ml-1 align-middle bg-blue-400 animate-pulse" />}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
