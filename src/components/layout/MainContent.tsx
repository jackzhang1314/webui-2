import React from 'react';
import { Share, Bookmark, Star, MoreHorizontal } from 'lucide-react';
import ChatHeader from '../chat/ChatHeader';
import ChatMessages from '../chat/ChatMessages';
import ChatInput from '../chat/ChatInput';
import WelcomeScreen from '../welcome/WelcomeScreen';
import AgentTaskView from '../agent/AgentTaskView';
import { useAgentTask } from '../../hooks/useAgentTask';
import { Chat } from '../../types';

interface MainContentProps {
  currentChat?: Chat;
  addMessage: (chatId: string, message: { type: 'user' | 'assistant'; content: string; timestamp: Date }) => string;
}

const MainContent: React.FC<MainContentProps> = ({
  currentChat,
  addMessage
}) => {
  const agentTask = useAgentTask();

  const handleStartChat = (message: string) => {
    if (currentChat) {
      addMessage(currentChat.id, {
        type: 'user',
        content: message,
        timestamp: new Date()
      });
      
      // 如果是研究类任务，启动Agent Auto
      if (message.includes('研究') || message.includes('分析') || message.includes('调研') || message.includes('测试agent') || message.includes('测试')) {
        const steps = [
          { title: '访问和初步分析网站', url: 'https://manus.im/app', description: '正在访问目标网站，分析页面结构和基本信息' },
          { title: '深入分析前端技术架构', url: 'https://manus.im/app', description: '检查网站使用的前端框架、构建工具和技术栈' },
          { title: '整理和总结技术栈信息', url: 'https://manus.im/app', description: '汇总分析结果，整理技术架构文档' },
          { title: '向用户报告分析结果', url: 'https://manus.im/app', description: '生成详细的技术分析报告并展示给用户' }
        ];
        
        agentTask.createTask(
          message.includes('测试') ? 'Agent Auto 任务执行' : '研究网站技术架构', 
          message, 
          steps
        );
      }
    }
  };

  const handleSendMessage = (content: string) => {
    if (currentChat) {
      addMessage(currentChat.id, {
        type: 'user',
        content,
        timestamp: new Date()
      });
      
      // 检查是否需要启动Agent任务
      if (content.includes('研究') || content.includes('分析') || content.includes('调研') || content.includes('测试agent') || content.includes('测试')) {
        const steps = [
          { title: '访问和初步分析网站', url: 'https://manus.im/app', description: '正在访问目标网站，分析页面结构和基本信息' },
          { title: '深入分析前端技术架构', url: 'https://manus.im/app', description: '检查网站使用的前端框架、构建工具和技术栈' },
          { title: '整理和总结技术栈信息', url: 'https://manus.im/app', description: '汇总分析结果，整理技术架构文档' },
          { title: '向用户报告分析结果', url: 'https://manus.im/app', description: '生成详细的技术分析报告并展示给用户' }
        ];
        
        agentTask.createTask(
          content.includes('测试') ? 'Agent Auto 任务执行' : '研究网站技术架构', 
          content, 
          steps
        );
      }
    }
  };

  // 检查当前对话是否包含Agent任务触发词
  const shouldShowAgentView = currentChat && currentChat.messages.some(message => 
    message.type === 'user' && (
      message.content.includes('测试agent') || 
      message.content.includes('测试') ||
      message.content.includes('研究') || 
      message.content.includes('分析') || 
      message.content.includes('调研')
    )
  ) && agentTask.currentTask;

  if (!currentChat || currentChat.messages.length === 0) {
    return (
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-gray-800 rounded-full flex items-center justify-center">
              <span className="text-white text-sm font-bold">M</span>
            </div>
            <h1 className="text-lg font-medium text-gray-900">manus</h1>
            {/* Agent任务运行指示器 */}
            {agentTask.currentTask && agentTask.isRunning && (
              <div className="flex items-center gap-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full">
                <div className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                <span>Agent 执行中</span>
              </div>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            {/* Agent任务控制按钮 */}
            {agentTask.currentTask && (
              <button
                onClick={agentTask.stopTask}
                className="text-sm text-red-600 hover:text-red-700 transition-colors"
              >
                停止任务
              </button>
            )}
            <Share className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors" />
            <Bookmark className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors" />
            <Star className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors" />
            <MoreHorizontal className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors" />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          <WelcomeScreen onStartChat={handleStartChat} />
        </div>
      </div>
    );
  }

  // 如果应该显示Agent视图，则显示AgentTaskView
  if (shouldShowAgentView) {
    return (
      <AgentTaskView
        task={agentTask.currentTask!}
        isRunning={agentTask.isRunning}
        onPause={agentTask.pauseTask}
        onResume={agentTask.resumeTask}
        onStop={agentTask.stopTask}
        onSendMessage={handleSendMessage}
      />
    );
  }

  // 正常的对话界面
  return (
    <div className="flex-1 flex flex-col h-screen">
      <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
        <h1 className="text-lg font-semibold text-gray-900 truncate">
          {currentChat.title}
        </h1>
        
        <div className="flex items-center gap-2">
          {/* Agent任务运行指示器 */}
          {agentTask.currentTask && agentTask.isRunning && (
            <div className="flex items-center gap-2 px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full mr-2">
              <div className="w-3 h-3 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <span>Agent 执行中</span>
            </div>
          )}
          
          {/* Agent任务控制按钮 */}
          {agentTask.currentTask && (
            <button
              onClick={agentTask.stopTask}
              className="text-sm text-red-600 hover:text-red-700 transition-colors mr-2"
            >
              停止任务
            </button>
          )}
          
          <Share className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors" />
          <Bookmark className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors" />
          <Star className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors" />
          <MoreHorizontal className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors" />
        </div>
      </div>
      <ChatMessages messages={currentChat.messages} />
      <ChatInput
        onSendMessage={handleSendMessage}
      />
    </div>
  );
};

export default MainContent;