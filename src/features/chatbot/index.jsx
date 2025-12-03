import { useState } from 'react';
import { MessageSquare, X } from 'lucide-react'; // npm install lucide-react
import MessageBubble from './components/MessageBubble';
import ChatInput from './components/ChatInput';
import { useChat } from './hooks/useChat.js';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { messages, isLoading, sendMessage } = useChat();

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 font-sans">
      
      {/* 1. Chat Window (Hidden/Shown based on state) */}
      {isOpen && (
        <div className="w-[350px] h-[500px] bg-white rounded-xl shadow-2xl border border-gray-200 flex flex-col animate-in fade-in slide-in-from-bottom-10 duration-200">
          
          {/* Header */}
          <div className="bg-blue-600 p-4 rounded-t-xl flex justify-between items-center text-white">
            <h3 className="font-semibold tracking-wide">AI Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="hover:bg-blue-500 p-1 rounded">
              <X size={20} />
            </button>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg.text} isUser={msg.isUser} />
            ))}
            {isLoading && (
              <div className="text-xs text-gray-400 italic ml-2">Bot is typing...</div>
            )}
          </div>

          {/* Input Area */}
          <ChatInput onSend={sendMessage} disabled={isLoading} />
        </div>
      )}

      {/* 2. Toggle Button (Always Visible) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="h-14 w-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-105"
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </button>
    </div>
  );
};

export default ChatWidget;