import React from 'react';
import { MoreHorizontal, Trash2, Share, Edit3, Star, ExternalLink, StarIcon } from 'lucide-react';
import Avatar from '../ui/Avatar';
import DeleteConfirmModal from '../modals/DeleteConfirmModal';
import ShareModal from '../modals/ShareModal';
import { Chat } from '../../types';
import { formatTime, getChatIconColor, truncateText } from '../../utils/helpers';

interface ChatListItemProps {
  chat: Chat;
  isActive: boolean;
  onClick: () => void;
  onDelete: () => void;
  onRename?: (newTitle: string) => void;
  onToggleFavorite?: () => void;
  onShare?: () => void;
  onOpenInNewTab?: () => void;
}

const ChatListItem: React.FC<ChatListItemProps> = ({
  chat,
  isActive,
  onClick,
  onDelete,
  onRename,
  onToggleFavorite,
  onShare,
  onOpenInNewTab
}) => {
  const [showContextMenu, setShowContextMenu] = React.useState(false);
  const [contextMenuPosition, setContextMenuPosition] = React.useState({ x: 0, y: 0 });
  const [isRenaming, setIsRenaming] = React.useState(false);
  const [newTitle, setNewTitle] = React.useState(chat.title);
  const [showDeleteModal, setShowDeleteModal] = React.useState(false);
  const [showShareModal, setShowShareModal] = React.useState(false);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenuPosition({ x: e.clientX, y: e.clientY });
    setShowContextMenu(true);
  };

  const handleRename = () => {
    setIsRenaming(true);
    setShowContextMenu(false);
  };

  const handleRenameSubmit = () => {
    if (newTitle.trim() && onRename) {
      onRename(newTitle.trim());
    }
    setIsRenaming(false);
  };

  const handleRenameCancel = () => {
    setNewTitle(chat.title);
    setIsRenaming(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleRenameSubmit();
    } else if (e.key === 'Escape') {
      handleRenameCancel();
    }
  };

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowContextMenu(false);
    setShowDeleteModal(true);
  };

  const handleShare = () => {
    setShowContextMenu(false);
    setShowShareModal(true);
  };

  const handleToggleFavorite = () => {
    setShowContextMenu(false);
    if (onToggleFavorite) {
      onToggleFavorite();
    }
  };

  const handleOpenInNewTab = () => {
    setShowContextMenu(false);
    onOpenInNewTab?.();
  };

  // Close context menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => setShowContextMenu(false);
    if (showContextMenu) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showContextMenu]);

  return (
    <>
      <div
        onClick={onClick}
        onContextMenu={handleContextMenu}
        className={`group flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors duration-200 relative min-h-[72px] border ${
          isActive ? 'bg-blue-50 border-blue-200' : 'border-transparent hover:bg-gray-100'
        }`}
      >
        <div className={`w-6 h-6 ${getChatIconColor(chat.id)} rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mt-0.5`}>
          M
        </div>
        
        <div className="flex-1 min-w-0 py-0.5">
          {isRenaming ? (
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              onBlur={handleRenameSubmit}
              onKeyPress={handleKeyPress}
              className="text-sm font-medium text-gray-900 bg-white border border-blue-300 rounded px-2 py-1 w-full focus:outline-none focus:ring-2 focus:ring-blue-500 h-5"
              autoFocus
            />
          ) : (
            <p className="text-sm font-medium text-gray-900 truncate leading-5 h-5">
              {truncateText(chat.title, 25)}
            </p>
          )}
          <p className="text-xs text-gray-500 mt-1 leading-4 h-4">
            {formatTime(chat.updatedAt)}
          </p>
        </div>

        <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0 mt-0.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setContextMenuPosition({ x: e.currentTarget.getBoundingClientRect().right, y: e.currentTarget.getBoundingClientRect().top });
              setShowContextMenu(true);
            }}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors w-6 h-6 flex items-center justify-center"
            title="更多选项"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Context Menu */}
      {showContextMenu && (
        <div
          className="fixed bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 min-w-[160px]"
          style={{
            left: Math.min(contextMenuPosition.x, window.innerWidth - 180),
            top: Math.min(contextMenuPosition.y, window.innerHeight - 200),
          }}
        >
          <button
            onClick={handleShare}
            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
          >
            <Share className="w-4 h-4" />
            分享
          </button>
          
          <button
            onClick={handleRename}
            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
          >
            <Edit3 className="w-4 h-4" />
            重命名
          </button>
          
          <button
            onClick={handleToggleFavorite}
            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
          >
            <Star className={`w-4 h-4 ${chat.isFavorited ? 'fill-yellow-400 text-yellow-400' : ''}`} />
            {chat.isFavorited ? '取消收藏' : '添加到收藏'}
          </button>
          
          <button
            onClick={handleOpenInNewTab}
            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
          >
            <ExternalLink className="w-4 h-4" />
            在新标签中打开
          </button>
          
          <hr className="my-1 border-gray-100" />
          
          <button
            onClick={handleDelete}
            className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3"
          >
            <Trash2 className="w-4 h-4" />
            删除
          </button>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        onConfirm={onDelete}
        chatTitle={chat.title}
      />

      {/* Share Modal */}
      <ShareModal
        isOpen={showShareModal}
        onClose={() => setShowShareModal(false)}
        chatTitle={chat.title}
        chatId={chat.id}
      />
    </>
  );
};

export default ChatListItem;