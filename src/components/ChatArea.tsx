import type { Message } from '../types';
import { MessageList } from './MessageList';
import { ChatInput } from './ChatInput';

interface ChatAreaProps {
  messages: Message[];
  loading: boolean;
  error: string | null;
  onSendMessage: (message: string) => void;
  hasConversation: boolean;
}

export const ChatArea = ({
  messages,
  loading,
  error,
  onSendMessage,
  hasConversation,
}: ChatAreaProps) => {
  return (
    <div className="flex-1 flex flex-col h-screen bg-dark-900 md:ml-64">
      {/* Error Toast */}
      {error && (
        <div className="fixed top-4 right-4 max-w-sm bg-red-900 text-red-100 px-4 py-3 rounded-lg shadow-lg animate-in z-50">
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Messages Area */}
      <MessageList messages={messages} loading={loading} />

      {/* Chat Input */}
      <ChatInput onSendMessage={onSendMessage} disabled={loading || !hasConversation} />

      {/* Input Area Spacer */}
      <div className="h-20" />
    </div>
  );
};
