import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Message {
  role: "user" | "bot";
  content: string;
}

interface ChatState {
  messages: Message[];
  addMessage: (msg: Message) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatState>()(
  persist(
    (set) => ({
      messages: [],
      addMessage: (msg: Message) => set((state) => ({ messages: [...state.messages, msg] })),
      clearMessages: () => set({ messages: [] }),
    }),
    {
      name: 'crisis-chat-storage', // name of the item in local storage
    }
  )
);
