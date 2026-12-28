import { Plus, Trash2, ChevronDown } from 'lucide-react';
import type { Conversation } from '../types';
import { useState } from 'react';

interface SidebarProps {
  conversations: Conversation[];
  currentConversationId: string | null;
  onNewChat: () => void;
  onSelectConversation: (conversationId: string) => void;
  onDeleteConversation: (conversationId: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const Sidebar = ({
  conversations,
  currentConversationId,
  onNewChat,
  onSelectConversation,
  onDeleteConversation,
  isOpen,
  onToggle,
}: SidebarProps) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={onToggle}
        className="md:hidden fixed top-4 left-4 z-20 p-2 hover:bg-dark-800 rounded-lg transition-colors"
      >
        <ChevronDown size={20} />
      </button>

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen w-64 bg-dark-850 border-r border-dark-700 flex flex-col transition-all duration-300 z-10 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Logo and New Chat */}
        <div className="p-4 border-b border-dark-700 flex flex-col gap-2">
          <h1 className="text-xl font-bold text-white">Gemini Chat</h1>
          <button
            onClick={onNewChat}
            className="flex items-center gap-2 w-full px-4 py-2 rounded-lg bg-dark-800 hover:bg-dark-700 text-white transition-colors font-medium"
          >
            <Plus size={20} />
            New Chat
          </button>
        </div>

        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-3">
          <div className="text-xs text-dark-500 font-semibold px-2 py-2 mb-2">
            HISTORY
          </div>
          <div className="space-y-1">
            {conversations.length === 0 ? (
              <p className="text-xs text-dark-500 px-2 py-2">No conversations yet</p>
            ) : (
              conversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onMouseEnter={() => setHoveredId(conversation.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  className={`group relative flex items-center gap-2 px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                    currentConversationId === conversation.id
                      ? 'bg-dark-700 text-white'
                      : 'text-dark-400 hover:bg-dark-800 hover:text-gray-100'
                  }`}
                  onClick={() => onSelectConversation(conversation.id)}
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-sm truncate">
                      {conversation.title || 'New Conversation'}
                    </p>
                  </div>
                  {hoveredId === conversation.id && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteConversation(conversation.id);
                      }}
                      className="p-1 hover:bg-dark-600 rounded transition-colors flex-shrink-0"
                      title="Delete conversation"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-dark-700 text-xs text-dark-500">
          <p>Gemini Chat UI v1.0</p>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 md:hidden z-5"
          onClick={onToggle}
        />
      )}
    </>
  );
};
