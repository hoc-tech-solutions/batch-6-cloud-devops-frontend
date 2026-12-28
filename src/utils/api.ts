import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const chatAPI = {
  sendMessage: (conversationId: string | null, message: string, userId: string = 'default-user') =>
    api.post('/api/chat/send', { conversationId, message, userId }),

  getConversations: (userId: string = 'default-user') =>
    api.get('/api/chat/conversations', { params: { userId } }),

  getConversation: (conversationId: string) =>
    api.get(`/api/chat/conversations/${conversationId}`),

  deleteConversation: (conversationId: string) =>
    api.delete(`/api/chat/conversations/${conversationId}`),

  createConversation: (initialMessage: string, userId: string = 'default-user') =>
    api.post('/api/chat/conversations', { initialMessage, userId }),
};

export default api;
