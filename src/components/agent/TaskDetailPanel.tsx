import React, { useState } from 'react';
import { 
  Monitor, 
  Maximize2, 
  ExternalLink,
  Minimize2,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  Clock,
  Globe,
  Play,
  Pause,
  SkipForward,
  MoreHorizontal
} from 'lucide-react';
import Button from '../ui/Button';
import { AgentTask } from '../../types';

interface TaskDetailPanelProps {
  task: AgentTask;
  isRunning: boolean;
  playbackProgress: number;
  isPlaybackMode: boolean;
  onProgressChange: (progress: number) => void;
  onStepForward: () => void;
  onStepBackward: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onJumpToLive?: () => void;
}

const TaskDetailPanel: React.FC<TaskDetailPanelProps> = ({
  task,
  isRunning,
  playbackProgress,
  isPlaybackMode,
  onProgressChange,
  onStepForward,
  onStepBackward,
  onPause,
  onResume,
  onStop,
  onJumpToLive
}) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const [isProgressExpanded, setIsProgressExpanded] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  
  const currentStep = task.steps[task.currentStepIndex];
  const completedSteps = task.steps.filter(step => step.status === 'completed').length;

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const progress = (clickX / rect.width) * 100;
    onProgressChange(Math.max(0, Math.min(100, progress)));
  };

  const handleProgressDrag = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const dragX = e.clientX - rect.left;
    const progress = (dragX / rect.width) * 100;
    onProgressChange(Math.max(0, Math.min(100, progress)));
  };

  const handleMouseDown = () => {
    setIsDragging(true);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  React.useEffect(() => {
    if (isDragging) {
      const handleGlobalMouseUp = () => setIsDragging(false);
      document.addEventListener('mouseup', handleGlobalMouseUp);
      return () => document.removeEventListener('mouseup', handleGlobalMouseUp);
    }
  }, [isDragging]);
  const handleMinimize = () => {
    setIsMinimized(!isMinimized);
  };

  // 监听外部展开请求
  React.useEffect(() => {
    const handleExpandPanel = (event: CustomEvent) => {
      if (isMinimized) {
        setIsMinimized(false);
      }
    };

    window.addEventListener('expandTaskPanel' as any, handleExpandPanel);
    return () => {
      window.removeEventListener('expandTaskPanel' as any, handleExpandPanel);
    };
  }, [isMinimized]);

  if (isMinimized) {
    return (
      <div className="fixed bottom-6 right-6 z-50">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-4 w-80 hover:scale-105 transition-transform">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                <Monitor className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <h3 className="font-medium text-gray-900 text-sm">Manus Agent</h3>
                <p className="text-xs text-gray-500">
                  {isPlaybackMode ? (
                    playbackProgress === 100 ? '回放模式 - 已完成' : 
                    (() => {
                      const playbackStepIndex = Math.floor((playbackProgress / 100) * task.steps.length);
                      const currentStep = task.steps[playbackStepIndex];
                      return currentStep ? `回放: ${currentStep.title}` : '回放模式';
                    })()
                  ) : (
                    task.currentStepIndex < task.steps.length ? 
                    (() => {
                      const currentStep = task.steps[task.currentStepIndex];
                      return currentStep ? `执行中: ${currentStep.title}` : '正在执行任务';
                    })() : '任务已完成'
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={handleMinimize}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <Maximize2 className="w-4 h-4" />
            </button>
          </div>
          
          <div className="space-y-2">
            <div className="p-2 bg-gray-50 rounded-lg">
              <div className="text-xs text-gray-500 mb-1">当前步骤</div>
              <div className="text-sm font-medium text-gray-800 truncate">
                {isPlaybackMode ? (
                  playbackProgress === 100 ? '任务已完成' :
                  (() => {
                    const playbackStepIndex = Math.floor((playbackProgress / 100) * task.steps.length);
                    const currentStep = task.steps[playbackStepIndex];
                    return currentStep?.title || '准备中...';
                  })()
                ) : (
                  task.currentStepIndex < task.steps.length ?
                  (() => {
                    const currentStep = task.steps[task.currentStepIndex];
                    return currentStep?.title || '准备中...';
                  })() : '任务已完成'
                )}
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between">
                <div className="text-xs text-gray-500">进度</div>
                <div className="text-xs text-gray-600">
                  {completedSteps}/{task.steps.length}
                </div>
              </div>
              
              <div 
                className="w-full bg-gray-200 rounded-full h-2 mt-1 cursor-pointer"
                onClick={handleProgressBarClick}
              >
                <div 
                  className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${playbackProgress}%` }}
                />
              </div>
            </div>
            
            {isRunning && !isPlaybackMode && (
              <div className="flex items-center gap-2 text-xs text-blue-600 bg-blue-50 py-1 px-2 rounded">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                <span>执行中</span>
              </div>
            )}
            
            {isPlaybackMode && (
              <div className="flex items-center gap-2 text-xs text-yellow-600 bg-yellow-50 py-1 px-2 rounded">
                <div className="w-2 h-2 bg-yellow-500 rounded-full" />
                <span>回放模式</span>
              </div>
            )}
            
            {task.status === 'completed' && (
              <div className="flex items-center gap-2 text-xs text-green-600 bg-green-50 py-1 px-2 rounded">
                <CheckCircle className="w-3 h-3" />
                <span>已完成</span>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-[480px] bg-white flex flex-col h-full border-l border-gray-200 relative">
      {/* 第一部分：头部信息区 */}
      <div className="p-6 bg-white flex-shrink-0">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Manus的电脑</h3>
          <div className="flex items-center gap-1">
            <Button 
              variant="ghost" 
              size="sm" 
              icon={Minimize2}
              onClick={handleMinimize}
              className="text-gray-400 hover:text-gray-600"
            />
            <Button 
              variant="ghost" 
              size="sm" 
              icon={ExternalLink}
              className="text-gray-400 hover:text-gray-600"
            />
          </div>
        </div>
        
        <div className="text-sm text-gray-600 mb-4">
          {isPlaybackMode ? 'Manus 回放模式' : 'Manus 正在使用浏览器'}
        </div>
        
        <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
          <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
            <Globe className="w-5 h-5 text-gray-600" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm text-gray-900 mb-1">
              {isPlaybackMode ? '回放浏览' : '正在浏览'}
            </div>
            <div className="text-xs text-blue-600 break-all">
              https://blog.csdn.net/nal/article/details/148685726
            </div>
          </div>
        </div>
      </div>

      {/* 第二部分：浏览器预览区 */}
      <div className="flex-1 mx-6 mb-4 min-h-0 pb-32">
        <div className="bg-gray-50 border border-gray-200 rounded-xl overflow-hidden h-full relative">
          {/* 浏览器地址栏 */}
          <div className="bg-white px-4 py-3 border-b border-gray-200">
            <div className="text-sm text-gray-600 text-center truncate">
              https://blog.csdn.net/nal/article/det...
            </div>
          </div>
          
          {/* 网页内容预览 */}
          <div className="h-full bg-white p-4 overflow-hidden">
            <div className="space-y-4">
              {/* 模拟网页内容 */}
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-xs font-bold">C</span>
                </div>
                <span className="text-sm text-gray-600">CSDN 博客</span>
              </div>
              
              <h2 className="text-lg font-semibold text-gray-900 mb-2">
                介绍Claude Code SDK 技术架构和应用场景
              </h2>
              
              <div className="text-xs text-gray-500 mb-4">
                发布于 2024-06-16 10:48:13 来源 937 阅读 33 收藏 79
              </div>
              
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg p-6 text-white">
                <h3 className="text-lg font-bold mb-2">深度介绍Claude Code SDK</h3>
                <p className="text-sm opacity-90">技术架构与应用场景</p>
              </div>
              
              <div className="space-y-2 text-sm text-gray-700">
                <p>关键词：Claude Code SDK、AI编程助手、开发工具流程自动化</p>
                <div className="space-y-1">
                  <p>□ 目录</p>
                  <p className="ml-4 text-blue-600">• 1. 概述与背景</p>
                  <p className="ml-4 text-blue-600">• 2. Claude Code SDK 核心技术架构</p>
                  <p className="ml-8 text-gray-600">◦ 2.1 基础架构设计</p>
                  <p className="ml-8 text-gray-600">◦ 2.2 Model Context Protocol (MCP)</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* 跳到实时按钮 - 只在回放模式显示 */}
          {isPlaybackMode && (
            <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2">
              <button 
                onClick={onJumpToLive}
                className="flex items-center gap-2 bg-white shadow-lg rounded-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
              >
                <Play className="w-4 h-4" />
                <span>跳到实时</span>
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          )}
          
          {/* 底部播放控制条 */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-3 bg-white rounded-lg p-3 shadow-lg">
              <button 
                onClick={onStepBackward}
                className="p-1 text-gray-600 hover:text-gray-800 transition-colors"
                title="上一步"
              >
                <SkipForward className="w-4 h-4 transform rotate-180" />
              </button>
              {isPlaybackMode ? (
                <button 
                  onClick={onJumpToLive}
                  className="p-1 text-gray-600 hover:text-gray-800 transition-colors"
                  title="跳到实时"
                >
                  <Play className="w-4 h-4" />
                </button>
              ) : (
                <button 
                  onClick={onStepBackward}
                  className="p-1 text-gray-600 hover:text-gray-800 transition-colors"
                  title="暂停"
                >
                  <Pause className="w-4 h-4" />
                </button>
              )}
              <div 
                className="flex-1 bg-gray-200 rounded-full h-1 relative cursor-pointer"
                onClick={handleProgressBarClick}
                onMouseMove={handleProgressDrag}
              >
                <div 
                  className="bg-blue-500 h-1 rounded-full transition-all duration-200" 
                  style={{ width: `${playbackProgress}%` }} 
                />
                <div 
                  className="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 bg-blue-500 rounded-full cursor-grab active:cursor-grabbing hover:scale-110 transition-transform"
                  style={{ left: `${playbackProgress}%`, marginLeft: '-6px' }}
                  onMouseDown={handleMouseDown}
                  onMouseUp={handleMouseUp}
                />
              </div>
              <button 
                onClick={onStepForward}
                className="p-1 text-gray-600 hover:text-gray-800 transition-colors"
                title="下一步"
              >
                <SkipForward className="w-4 h-4" />
              </button>
              <span className="text-xs text-gray-500">
                {playbackProgress === 100 ? '实时' : `${Math.round(playbackProgress)}%`}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 第三部分：任务进度区 */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6">
          <button
            onClick={() => setIsProgressExpanded(!isProgressExpanded)}
            className="w-full flex items-center justify-between text-left hover:bg-gray-100 rounded-lg p-2 -m-2 transition-colors"
          >
            <div className="flex items-center gap-3">
              {task.status === 'completed' ? (
                <CheckCircle className="w-5 h-5 text-green-500" />
              ) : task.status === 'running' ? (
                <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              ) : (
                <Clock className="w-5 h-5 text-gray-400" />
              )}
              <div>
                <div className="text-sm font-medium text-gray-900">
                  {isPlaybackMode ? (
                    playbackProgress === 100 ? '任务已完成' :
                    (() => {
                      const playbackStepIndex = Math.floor((playbackProgress / 100) * task.steps.length);
                      const currentStep = task.steps[playbackStepIndex];
                      return currentStep?.title || '准备中...';
                    })()
                  ) : (
                    task.currentStepIndex < task.steps.length ?
                    (() => {
                      const currentStep = task.steps[task.currentStepIndex];
                      return currentStep?.title || '准备中...';
                    })() : '任务已完成'
                  )}
                  {isPlaybackMode && (
                    <span className="ml-2 text-xs text-yellow-600 bg-yellow-100 px-2 py-0.5 rounded-full">
                      回放
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-500">
                  {isPlaybackMode ? (
                    playbackProgress === 100 ? `${task.steps.length} / ${task.steps.length}` :
                    (() => {
                      const playbackStepIndex = Math.floor((playbackProgress / 100) * task.steps.length);
                      return `${playbackStepIndex} / ${task.steps.length}`;
                    })()
                  ) : (
                    `${task.steps.filter(step => step.status === 'completed').length} / ${task.steps.length}`
                  )}
                </div>
              </div>
            </div>
            {isProgressExpanded ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>

          {/* 展开的进度列表 */}
          {isProgressExpanded && (
            <div className="mt-4 pt-4 border-t border-gray-200 space-y-2 animate-in slide-in-from-top-4 duration-200">
              {task.steps.map((step, index) => (
                <div key={step.id} className="flex items-center gap-3 text-sm py-2 px-3 bg-white rounded-lg">
                  <div className="flex-shrink-0">
                    {step.status === 'completed' ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : step.status === 'running' ? (
                      <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Clock className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                  <span className={`flex-1 truncate ${
                    step.status === 'completed' ? 'text-green-700' :
                    step.status === 'running' ? 'text-blue-700' :
                    'text-gray-500'
                  }`}>
                    {isPlaybackMode ? (
                      playbackProgress === 100 ? (
                        index < task.steps.length ? step.title : '任务已完成'
                      ) : (
                        (() => {
                          const playbackStepIndex = Math.floor((playbackProgress / 100) * task.steps.length);
                          return index <= playbackStepIndex ? step.title : step.title;
                        })()
                      )
                    ) : (
                      step.title
                    )}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskDetailPanel;