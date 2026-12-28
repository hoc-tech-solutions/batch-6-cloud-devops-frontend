import { useState } from 'react';
import { Send } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  disabled?: boolean;
}

export const ChatInput = ({ onSendMessage, disabled = false }: ChatInputProps) => {
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (message.trim()) {
        onSendMessage(message.trim());
        setMessage('');
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="border-t border-dark-700 bg-dark-900 px-4 py-4 fixed bottom-0 left-64 right-0 md:left-64 sm:left-0"
    >
      <div className="max-w-4xl mx-auto flex gap-3 items-end">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask ChatGPT..."
          disabled={disabled}
          rows={1}
          className="flex-1 bg-dark-800 text-white border border-dark-700 rounded-lg px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 resize-none max-h-32"
          style={{
            minHeight: '44px',
            height: Math.min(message.split('\n').length * 20 + 24, 128) + 'px',
          }}
        />
        <button
          type="submit"
          disabled={!message.trim() || disabled}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-dark-700 disabled:text-dark-500 disabled:cursor-not-allowed text-white rounded-full p-2 transition-colors flex-shrink-0"
          title="Send message (Enter)"
        >
          <Send size={20} />
        </button>
      </div>
    </form>
  );
};
