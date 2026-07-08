"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { PageTransition } from "@/components/ui/page-transition";
import { BottomNav } from "@/components/ui/bottom-nav";
import { Mascot } from "@/components/ui/mascot";
import { Button } from "@/components/ui/button";
import { useChatStore } from "@/store/chat-store";
import { suggestedPrompts } from "@/mock/chat";
import { cn } from "@/lib/utils";
import { ArrowLeft, Send, Sparkles, RotateCcw } from "lucide-react";

export default function ChatPage() {
  const router = useRouter();
  const { messages, isTyping, sendMessage, clearChat } = useChatStore();
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim() || isTyping) return;
    sendMessage(input.trim());
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestion = (prompt: string) => {
    sendMessage(prompt);
  };

  return (
    <PageTransition className="h-dvh flex flex-col bg-surface dark:bg-navy">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-4 border-b border-surface-container-low dark:border-navy-300">
        <button onClick={() => router.back()} className="p-1" aria-label="Go back">
          <ArrowLeft size={22} className="text-on-surface dark:text-white" />
        </button>
        <Mascot mood="happy" size="sm" animate={false} />
        <div className="flex-1">
          <h1 className="font-bold text-on-surface dark:text-white">FinBuddy AI</h1>
          <p className="text-xs text-primary-container font-medium">Online • Ready to help</p>
        </div>
        <button
          onClick={clearChat}
          className="p-2 rounded-full hover:bg-surface-container-low transition-colors"
          aria-label="Clear chat"
        >
          <RotateCcw size={18} className="text-on-surface-variant" />
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-4 scrollbar-hide">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3 }}
              className={cn(
                "flex gap-2",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {msg.role === "assistant" && (
                <Mascot mood="happy" size="sm" animate={false} className="shrink-0 mt-1 w-8 h-8" />
              )}
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed",
                  msg.role === "user"
                    ? "bg-primary-container text-white rounded-br-md"
                    : "glass dark:bg-navy-300 text-on-surface dark:text-gray-200 rounded-bl-md"
                )}
              >
                <div className="whitespace-pre-wrap">{msg.content}</div>
                <p className={cn(
                  "text-[10px] mt-1.5",
                  msg.role === "user" ? "text-white/60" : "text-on-surface-variant"
                )}>
                  {msg.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Typing Indicator */}
        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-2 items-start"
          >
            <Mascot mood="thinking" size="sm" animate={true} className="w-8 h-8" />
            <div className="glass dark:bg-navy-300 rounded-2xl rounded-bl-md px-4 py-3">
              <div className="flex gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-2 h-2 rounded-full bg-primary-container"
                    animate={{ y: [0, -6, 0] }}
                    transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Suggestions */}
        {messages.length <= 1 && !isTyping && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="pt-4"
          >
            <p className="text-xs font-semibold text-on-surface-variant mb-3 flex items-center gap-1">
              <Sparkles size={12} /> Suggested Questions
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestedPrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handleSuggestion(prompt)}
                  className="px-3 py-2 rounded-full text-xs font-medium bg-surface-container-low dark:bg-navy-300 text-on-surface dark:text-gray-300 hover:bg-surface-container transition-colors"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* Input */}
      <div className="px-5 py-3 border-t border-surface-container-low dark:border-navy-300 bg-surface/80 dark:bg-navy/80 backdrop-blur-lg">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask FinBuddy anything..."
            className="flex-1 h-11 px-4 rounded-full bg-surface-container-low dark:bg-navy-300 text-sm text-on-surface dark:text-white placeholder:text-on-surface-variant border-2 border-transparent focus:border-primary-container focus:outline-none transition-colors"
            disabled={isTyping}
          />
          <Button
            size="icon"
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="shrink-0"
          >
            <Send size={18} />
          </Button>
        </div>
      </div>

      <BottomNav />
    </PageTransition>
  );
}
