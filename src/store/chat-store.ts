import { create } from "zustand";
import { ChatMessage } from "@/types";
import { generateId } from "@/lib/utils";
import { getAiResponse } from "@/mock/chat";

interface ChatState {
  messages: ChatMessage[];
  isTyping: boolean;
  sendMessage: (content: string) => void;
  clearChat: () => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [
    {
      id: "welcome",
      role: "assistant",
      content: "Hey Ankit! 👋 I'm your FinBuddy AI companion. I can help you track spending, split bills, find savings opportunities, and build better financial habits.\n\nWhat would you like to know today?",
      timestamp: new Date(),
    },
  ],
  isTyping: false,
  
  sendMessage: (content) => {
    const userMessage: ChatMessage = {
      id: generateId(),
      role: "user",
      content,
      timestamp: new Date(),
    };
    
    set((state) => ({
      messages: [...state.messages, userMessage],
      isTyping: true,
    }));
    
    // Simulate AI typing delay
    setTimeout(() => {
      const response = getAiResponse(content);
      const aiMessage: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };
      
      set((state) => ({
        messages: [...state.messages, aiMessage],
        isTyping: false,
      }));
    }, 1500 + Math.random() * 1000);
  },
  
  clearChat: () =>
    set({
      messages: [
        {
          id: "welcome",
          role: "assistant",
          content: "Chat cleared! How can I help you today? 😊",
          timestamp: new Date(),
        },
      ],
    }),
}));
