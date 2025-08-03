import React, { useState, useRef, useEffect } from 'react';
import { Paperclip, Image, Mic, Send, Link, MessageCircle } from 'lucide-react';
import Button from '../ui/Button';
import { useAI } from '../../hooks/useAI';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { generateResponse, isLoading } = useAI();

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 128)}px`;
    }
  };

  useEffect(() => {
    adjustTextareaHeight();
  }, [message]);

  const handleSend = async () => {
    if (message.trim() && !isLoading) {
      const userMessage = message.trim();
      setMessage('');
      
      // Send user message
      onSendMessage(userMessage);
      
      // Generate AI response
      try {
        const aiResponse = await generateResponse(userMessage);
        onSendMessage(aiResponse);
      } catch (error) {
        console.error('Failed to generate AI response:', error);
        onSendMessage('抱歉，我现在无法回复您的消息。请稍后再试。');
      }
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto p-6">
        <div className="relative flex items-end gap-3">
          <div className="flex-1">
            <div className="relative">
              <textarea
                ref={textareaRef}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="发送消息给 Manus"
                className="w-full max-h-32 px-6 py-4 pr-32 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
                rows={1}
                style={{ minHeight: '56px' }}
                disabled={isLoading}
              />
              
              <div className="absolute right-4 top-4 flex items-center gap-1">
                <Button variant="ghost" size="sm" icon={Paperclip} />
                <Button variant="ghost" size="sm" icon={Image} />
                <Button variant="ghost" size="sm" icon={Mic} />
                <Button 
                  variant="ghost" 
                  size="sm" 
                  icon={Send}
                  onClick={handleSend}
                  disabled={!message.trim() || isLoading}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;