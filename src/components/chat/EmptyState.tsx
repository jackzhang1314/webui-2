import React from 'react';
import { MessageSquare, Plus } from 'lucide-react';
import Button from '../ui/Button';

interface EmptyStateProps {
  onNewChat?: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({ onNewChat }) => {
  return (
    <div className="flex-1 flex items-center justify-center bg-gray-50">
      <div className="text-center max-w-md">
        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
          <MessageSquare className="w-8 h-8 text-gray-400" />
        </div>
        
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          开始新对话
        </h3>
        
        <p className="text-gray-500 mb-6">
          选择一个对话或创建新的对话开始聊天
        </p>
        
        {onNewChat && (
          <Button onClick={onNewChat} icon={Plus}>
            新建对话
          </Button>
        )}
      </div>
    </div>
  );
};

export default EmptyState;