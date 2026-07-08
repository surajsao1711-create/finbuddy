import { create } from "zustand";
import { ChatMessage } from "@/types";
import { generateId } from "@/lib/utils";
import { chatService } from "@/services/chat.service";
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
      content:
        "Hey Ankit! 👋 I'm your FinBuddy AI companion. I can help you track spending, split bills, find savings opportunities, and build better financial habits.\n\nWhat would you like to know today?",
      timestamp: new Date(),
    },
  ],
  isTyping: false,

  sendMessage: async (content) => {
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

    try {
      // Try real API first
      const token = typeof window !== "undefined" ? localStorage.getItem("finbuddy-token") : null;

      let responseText: string;

      if (token) {
        const response = await chatService.sendMessage(content);
        responseText = response.message;
      } else {
        // Fallback to mock when not authenticated
        await new Promise((r) => setTimeout(r, 1500 + Math.random() * 1000));
        responseText = getAiResponse(content);
      }

      const aiMessage: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: responseText,
        timestamp: new Date(),
      };

      set((state) => ({
        messages: [...state.messages, aiMessage],
        isTyping: false,
      }));
    } catch (err) {
      // Fallback to mock on API error
      const fallbackResponse = getAiResponse(content);
      const aiMessage: ChatMessage = {
        id: generateId(),
        role: "assistant",
        content: fallbackResponse,
        timestamp: new Date(),
      };

      set((state) => ({
        messages: [...state.messages, aiMessage],
        isTyping: false,
      }));
    }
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
