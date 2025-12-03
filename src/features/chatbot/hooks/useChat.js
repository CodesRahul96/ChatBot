import { useState } from 'react';
import { fetchChatResponse } from '../services/api';

export const useChat = () => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi! I am the Blogsify Bot. Ask me about pricing, features, or support!", isUser: false }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (text) => {
    if (!text.trim()) return;

    // 1. Add User Message
    const userMsg = { id: Date.now(), text: text, isUser: true };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // 2. Prepare History (Just for compatibility, we only use the last message)
      const historyShim = [...messages, userMsg].map(m => ({
        role: m.isUser ? 'user' : 'assistant',
        content: m.text
      }));

      // 3. Get Local Response
      const botReply = await fetchChatResponse(historyShim);

      // 4. Add Bot Message
      const botMsg = { id: Date.now() + 1, text: botReply, isUser: false };
      setMessages((prev) => [...prev, botMsg]);

    } catch (error) {
      console.error("Bot Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return { messages, isLoading, sendMessage };
};