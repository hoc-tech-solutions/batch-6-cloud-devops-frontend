export interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  loading?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ChatState {
  currentConversationId: string | null;
  conversations: Conversation[];
  loading: boolean;
  error: string | null;
}

export interface ChatResponse {
  conversationId: string;
  message: {
    content: string;
    sender: 'ai';
  };
}
