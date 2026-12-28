import { useState } from 'react';
import { Sidebar } from '../components/Sidebar';
import { ChatArea } from '../components/ChatArea';
import { useChat } from '../hooks/useChat';

export const ChatPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const {
    currentConversation,
    currentConversationId,
    conversations,
    loading,
    error,
    sendMessage,
    newChat,
    deleteConversation,
    loadConversation,
  } = useChat();

  const handleNewChat = () => {
    newChat();
    setSidebarOpen(false);
  };

  const handleSelectConversation = (conversationId: string) => {
    loadConversation(conversationId);
    setSidebarOpen(false);
  };

  const handleDeleteConversation = (conversationId: string) => {
    deleteConversation(conversationId);
  };

  const handleSendMessage = async (message: string) => {
    await sendMessage(message);
  };

  const messages = currentConversation?.messages || [];
  const hasConversation = currentConversationId !== null;

  return (
    <div className="flex h-screen bg-dark-900">
      {/* Sidebar */}
      <Sidebar
        conversations={conversations}
        currentConversationId={currentConversationId}
        onNewChat={handleNewChat}
        onSelectConversation={handleSelectConversation}
        onDeleteConversation={handleDeleteConversation}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Chat Area */}
      <ChatArea
        messages={messages}
        loading={loading}
        error={error}
        onSendMessage={handleSendMessage}
        hasConversation={hasConversation}
      />
    </div>
  );
};
