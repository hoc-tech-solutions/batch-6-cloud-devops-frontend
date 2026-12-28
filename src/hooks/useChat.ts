import { useState, useCallback, useEffect } from 'react';
import type { Conversation, Message, ChatState } from '../types';
import { chatAPI } from '../utils/api';

export const useChat = () => {
  const [state, setState] = useState<ChatState>({
    currentConversationId: null,
    conversations: [],
    loading: false,
    error: null,
  });

  const loadConversations = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const response = await chatAPI.getConversations();
      const conversations = response.data?.data || [];
      setState((prev) => ({
        ...prev,
        conversations: Array.isArray(conversations) ? conversations : [],
        loading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load conversations';
      setState((prev) => ({
        ...prev,
        loading: false,
        error: errorMessage,
      }));
    }
  }, []);

  const loadConversation = useCallback(async (conversationId: string) => {
    setState((prev) => ({ ...prev, loading: true, error: null }));
    try {
      const response = await chatAPI.getConversation(conversationId);
      setState((prev) => ({
        ...prev,
        currentConversationId: conversationId,
        conversations: prev.conversations.map((conv) =>
          conv.id === conversationId ? response.data : conv
        ),
        loading: false,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to load conversation';
      setState((prev) => ({
        ...prev,
        loading: false,
        error: errorMessage,
      }));
    }
  }, []);

  const sendMessage = useCallback(async (message: string) => {
    const { currentConversationId } = state;

    setState((prev) => ({
      ...prev,
      error: null,
    }));

    try {
      const userMessage: Message = {
        id: Date.now().toString(),
        content: message,
        sender: 'user',
        timestamp: new Date(),
      };

      setState((prev) => {
        const conversations = prev.conversations.map((conv) => {
          if (conv.id === currentConversationId) {
            return {
              ...conv,
              messages: [...(conv.messages || []), userMessage],
            };
          }
          return conv;
        });

        return {
          ...prev,
          conversations,
        };
      });

      const response = await chatAPI.sendMessage(currentConversationId, message);
      const { conversationId, aiResponse } = response.data?.data || {};

      const aiResponseMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse?.content || 'No response',
        sender: 'assistant',
        timestamp: new Date(aiResponse?.timestamp || Date.now()),
      };

      setState((prev) => {
        const updatedConversations = prev.conversations.map((conv) => {
          if (conv.id === conversationId || conv.id === currentConversationId) {
            return {
              ...conv,
              id: conversationId || conv.id,
              messages: [...(conv.messages || []), aiResponseMessage],
            };
          }
          return conv;
        });

        // If new conversation, add it to the list
        if (
          currentConversationId === null &&
          !updatedConversations.find((c) => c.id === conversationId)
        ) {
          updatedConversations.unshift({
            id: conversationId,
            title: message.substring(0, 50) + '...',
            messages: [userMessage, aiResponseMessage],
            createdAt: new Date(),
            updatedAt: new Date(),
          });
        }

        return {
          ...prev,
          currentConversationId: conversationId || currentConversationId,
          conversations: updatedConversations,
        };
      });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to send message';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
      }));
    }
  }, [state]);

  const newChat = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentConversationId: null,
    }));
  }, []);

  const deleteConversation = useCallback(async (conversationId: string) => {
    try {
      await chatAPI.deleteConversation(conversationId);
      setState((prev) => ({
        ...prev,
        conversations: prev.conversations.filter((conv) => conv.id !== conversationId),
        currentConversationId:
          prev.currentConversationId === conversationId ? null : prev.currentConversationId,
      }));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to delete conversation';
      setState((prev) => ({
        ...prev,
        error: errorMessage,
      }));
    }
  }, []);

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  const currentConversation = state.conversations.find(
    (conv) => conv.id === state.currentConversationId
  );

  return {
    ...state,
    currentConversation,
    sendMessage,
    loadConversation,
    newChat,
    deleteConversation,
    loadConversations,
  };
};
