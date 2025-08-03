import React from 'react';
import { Plus, Search, Calendar } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import ChatList from '../chat/ChatList';
import UserProfile from '../user/UserProfile';
import ScheduledTaskModal from '../modals/ScheduledTaskModal';
import ScheduledTaskList from '../scheduled/ScheduledTaskList';
import { Chat } from '../../types';
import { KEYBOARD_SHORTCUTS } from '../../constants';
import { useScheduledTasks } from '../../hooks/useScheduledTasks';

interface SidebarProps {
  chats: Chat[];
  currentChatId: string;
  createNewChat: () => void;
  selectChat: (chatId: string) => void;
  deleteChat: (chatId: string) => void;
  updateChatTitle?: (chatId: string, title: string) => void;
  toggleChatFavorite?: (chatId: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  chats,
  currentChatId,
  createNewChat,
  selectChat,
  deleteChat,
  updateChatTitle,
  toggleChatFavorite
}) => {
  const [activeTab, setActiveTab] = React.useState<'all' | 'favorite' | 'scheduled'>('all');
  const [showScheduledModal, setShowScheduledModal] = React.useState(false);
  const scheduledTasksHook = useScheduledTasks();
  
  // 根据当前标签页过滤对话
  const filteredChats = React.useMemo(() => {
    switch (activeTab) {
      case 'favorite':
        return chats.filter(chat => chat.isFavorited);
      case 'scheduled':
        return []; // 定时任务有单独的组件显示
      default:
        return chats;
    }
  }, [chats, activeTab]);

  const handleCreateScheduledTask = () => {
    setShowScheduledModal(true);
  };

  return (
    <>
    <div className="w-80 bg-gray-50 border-r border-gray-200 flex flex-col h-screen">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        {activeTab === 'scheduled' ? (
          <Button
            variant="outline"
            className="w-full justify-between"
            onClick={handleCreateScheduledTask}
          >
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span>新建定时计划</span>
            </div>
          </Button>
        ) : (
          <Button
            variant="outline"
            className="w-full justify-between"
            onClick={createNewChat}
          >
            <div className="flex items-center gap-2">
              <Plus className="w-4 h-4" />
              <span>新建任务</span>
            </div>
            <kbd className="px-2 py-1 text-xs bg-gray-100 rounded">
              {KEYBOARD_SHORTCUTS.newChat.replace('cmd', '⌘')}
            </kbd>
          </Button>
        )}
      </div>

      {/* Search */}
      <div className="p-4">
        <Input
          placeholder="搜索对话..."
          icon={Search}
        />
      </div>

      {/* Filter Tabs */}
      <div className="px-4 mb-4">
        <div className="flex gap-1 bg-gray-100 rounded-lg p-1">
          <button 
            onClick={() => setActiveTab('all')}
            className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'all' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            全部
          </button>
          <button 
            onClick={() => setActiveTab('favorite')}
            className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'favorite' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            收藏
          </button>
          <button 
            onClick={() => setActiveTab('scheduled')}
            className={`flex-1 px-3 py-1.5 text-sm font-medium rounded-md transition-colors ${
              activeTab === 'scheduled' 
                ? 'bg-white text-gray-900 shadow-sm' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            已定时
          </button>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto px-4">
        {activeTab === 'scheduled' ? (
          <ScheduledTaskList
            tasks={scheduledTasksHook.scheduledTasks}
            onToggleTask={scheduledTasksHook.toggleTask}
            onDeleteTask={scheduledTasksHook.deleteTask}
            onRunTask={scheduledTasksHook.runTask}
            onCreateTask={handleCreateScheduledTask}
          />
        ) : (
          <>
            <ChatList
              chats={filteredChats}
              currentChatId={currentChatId}
              onSelectChat={selectChat}
              onDeleteChat={deleteChat}
              onRenameChat={updateChatTitle}
              onToggleFavorite={toggleChatFavorite}
            />
            
            {/* 空状态提示 */}
            {activeTab === 'favorite' && filteredChats.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500 text-sm">还没有收藏的对话</p>
                <p className="text-gray-400 text-xs mt-1">右键点击对话可以添加到收藏</p>
              </div>
            )}
          </>
        )}
      </div>

      {/* User Profile */}
      <UserProfile />
    </div>

    {/* Scheduled Task Modal */}
    <ScheduledTaskModal
      isOpen={showScheduledModal}
      onClose={() => setShowScheduledModal(false)}
      onSave={scheduledTasksHook.createScheduledTask}
    />
    </>
  );
};

export default Sidebar;