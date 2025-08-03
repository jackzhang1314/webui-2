import React from 'react';
import ChatListItem from './ChatListItem';
import { Chat } from '../../types';

interface ChatListProps {
  chats: Chat[];
  currentChatId: string;
  onSelectChat: (chatId: string) => void;
  onDeleteChat: (chatId: string) => void;
  onRenameChat?: (chatId: string, newTitle: string) => void;
  onToggleFavorite?: (chatId: string) => void;
}

const ChatList: React.FC<ChatListProps> = ({
  chats,
  currentChatId,
  onSelectChat,
  onDeleteChat,
  onRenameChat,
  onToggleFavorite
}) => {
  const handleShare = (chat: Chat) => {
    // 实现分享功能
    console.log('分享对话:', chat.title);
    // 这里可以实现复制链接到剪贴板等功能
  };

  const handleToggleFavorite = (chat: Chat) => {
    if (onToggleFavorite) {
      onToggleFavorite(chat.id);
    }
  };

  const handleOpenInNewTab = (chat: Chat) => {
    // 实现在新标签页打开
    console.log('在新标签页打开:', chat.title);
    window.open(`/chat/${chat.id}`, '_blank');
  };

  if (chats.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500 text-sm">还没有对话</p>
        <p className="text-gray-400 text-xs mt-1">点击"新建任务"开始对话</p>
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {chats.map((chat) => (
        <ChatListItem
          key={chat.id}
          chat={chat}
          isActive={chat.id === currentChatId}
          onClick={() => onSelectChat(chat.id)}
          onDelete={() => onDeleteChat(chat.id)}
          onRename={(newTitle) => onRenameChat?.(chat.id, newTitle)}
          onShare={() => handleShare(chat)}
          onToggleFavorite={() => handleToggleFavorite(chat)}
          onOpenInNewTab={() => handleOpenInNewTab(chat)}
        />
      ))}
    </div>
  );
};

export default ChatList;