import React from 'react';
import { Bot } from 'lucide-react';
import Avatar from '../ui/Avatar';
import { Message } from '../../types';
import { formatTime } from '../../utils/helpers';

interface MessageItemProps {
  message: Message;
}

const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  if (message.type === 'user') {
    return (
      <div className="flex justify-end mb-6">
        <div className="max-w-3xl">
          <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
            <p className="text-gray-800 text-sm leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          </div>
          <div className="text-xs text-gray-500 mt-1 text-right">
            {formatTime(message.timestamp)}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-4 mb-8">
      <div className="flex-shrink-0">
        <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
          <Bot className="w-5 h-5 text-gray-600" />
        </div>
      </div>
      
      <div className="flex-1 max-w-none">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-sm font-medium text-gray-900">manus</span>
          <span className="text-xs text-gray-500">
            {formatTime(message.timestamp)}
          </span>
        </div>
        
        <div className="text-gray-800 text-sm leading-relaxed">
          <div dangerouslySetInnerHTML={{ __html: message.content }} />
        </div>
      </div>
    </div>
  );
};

export default MessageItem;