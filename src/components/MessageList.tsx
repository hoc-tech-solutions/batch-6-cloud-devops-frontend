import { useEffect, useRef } from 'react';
import type { Message } from '../types';
import { MessageItem } from './MessageItem';

interface MessageListProps {
  messages: Message[];
  loading: boolean;
}

export const MessageList = ({ messages, loading }: MessageListProps) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  if (messages.length === 0 && !loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-4 pb-20">
        <div className="text-center">
          <h2 className="text-3xl font-semibold text-white mb-2">Ready when you are</h2>
          <p className="text-dark-400 text-lg">
            Ask me anything or start a new conversation
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto">
      <div className="flex flex-col max-w-4xl mx-auto w-full">
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}

        {loading && (
          <div className="flex gap-4 py-4 px-6">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              G
            </div>
            <div className="bg-dark-800 rounded-lg rounded-bl-none px-4 py-3 flex gap-1">
              <div className="w-2 h-2 bg-dark-500 rounded-full animate-typing" style={{ animationDelay: '0s' }} />
              <div className="w-2 h-2 bg-dark-500 rounded-full animate-typing" style={{ animationDelay: '0.2s' }} />
              <div className="w-2 h-2 bg-dark-500 rounded-full animate-typing" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};
