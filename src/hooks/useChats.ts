import { useState, useCallback } from 'react';
import { Chat, Message } from '../types';
import { generateId, generateChatTitle } from '../utils/helpers';

export const useChats = () => {
  const [chats, setChats] = useState<Chat[]>([
    {
      id: '1',
      title: '什么是谷歌广告增强转化',
      messages: [
        {
          id: 'm1',
          type: 'user',
          content: '什么是谷歌广告增强转化，请你介绍一下。',
          timestamp: new Date(Date.now() - 3600000)
        },
        {
          id: 'm2',
          type: 'assistant',
          content: `思考过程 <span class="text-blue-500">▼</span>

好的，我来为您介绍一下谷歌广告的增强转化功能。

为了给您提供最准确的信息，我将首先通过网络搜索来获取相关的最新资料。好的，我已经为您查询了相关信息。现在为您详细介绍一下谷歌广告的"增强型转化"(Enhanced Conversions)功能。

<h3 class="text-lg font-semibold mt-6 mb-3">什么是谷歌广告增强型转化？</h3>

增强型转化是Google Ads提供的一项功能，旨在更准确地衡量广告转化效果，同时保护用户隐私。它通过补充现有的转化跟踪代码，将在您网站上获得的第一方用户数据（如电子邮件地址、姓名、电话号码等）以加密形式发送给谷歌，从而提高转化数据的准确性。`,
          timestamp: new Date(Date.now() - 3500000)
        }
      ],
      createdAt: new Date(Date.now() - 3600000),
      updatedAt: new Date(Date.now() - 3500000),
      isFavorited: false
    }
  ]);

  const [currentChatId, setCurrentChatId] = useState<string>('1');

  const createNewChat = useCallback(() => {
    const newChat: Chat = {
      id: generateId(),
      title: '新对话',
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
      isFavorited: false
    };
    
    setChats(prev => [newChat, ...prev]);
    setCurrentChatId(newChat.id);
    
    return newChat.id;
  }, []);

  const selectChat = useCallback((chatId: string) => {
    setCurrentChatId(chatId);
  }, []);

  const addMessage = useCallback((chatId: string, message: Omit<Message, 'id'>) => {
    const newMessage: Message = {
      ...message,
      id: generateId(),
    };

    setChats(prev => prev.map(chat => {
      if (chat.id === chatId) {
        const updatedMessages = [...chat.messages, newMessage];
        const updatedTitle = chat.messages.length === 0 
          ? generateChatTitle(message.content)
          : chat.title;

        return {
          ...chat,
          title: updatedTitle,
          messages: updatedMessages,
          updatedAt: new Date()
        };
      }
      return chat;
    }));

    return newMessage.id;
  }, []);

  const deleteChat = useCallback((chatId: string) => {
    setChats(prev => prev.filter(chat => chat.id !== chatId));
    
    // If deleting current chat, switch to another one
    if (chatId === currentChatId) {
      setChats(prev => {
        const remainingChats = prev.filter(chat => chat.id !== chatId);
        if (remainingChats.length > 0) {
          setCurrentChatId(remainingChats[0].id);
        } else {
          // Create a new chat if no chats remain
          const newChatId = createNewChat();
          setCurrentChatId(newChatId);
        }
        return prev;
      });
    }
  }, [currentChatId, createNewChat]);

  const updateChatTitle = useCallback((chatId: string, title: string) => {
    setChats(prev => prev.map(chat => 
      chat.id === chatId 
        ? { ...chat, title, updatedAt: new Date() }
        : chat
    ));
  }, []);

  const toggleChatFavorite = useCallback((chatId: string) => {
    setChats(prev => prev.map(chat => 
      chat.id === chatId 
        ? { ...chat, isFavorited: !chat.isFavorited, updatedAt: new Date() }
        : chat
    ));
  }, []);

  const currentChat = chats.find(chat => chat.id === currentChatId);

  return {
    chats,
    currentChat,
    currentChatId,
    createNewChat,
    selectChat,
    addMessage,
    deleteChat,
    updateChatTitle,
    toggleChatFavorite
  };
};