import React, { useState } from 'react';
import { Bot, ChevronDown, ChevronUp } from 'lucide-react';
import TaskStepItem from './TaskStepItem';
import TaskDetailPanel from './TaskDetailPanel';
import ChatInput from '../chat/ChatInput';
import { AgentTask } from '../../types';
import { formatTime } from '../../utils/helpers';

interface AgentTaskViewProps {
  task: AgentTask;
  isRunning: boolean;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onSendMessage: (message: string) => void;
}

const AgentTaskView: React.FC<AgentTaskViewProps> = ({
  task,
  isRunning,
  onPause,
  onResume,
  onStop,
  onSendMessage
}) => {
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set());
  const [showAllSteps, setShowAllSteps] = useState(true);
  const [playbackProgress, setPlaybackProgress] = useState(100); // 0-100, 100表示实时
  const [isPlaybackMode, setIsPlaybackMode] = useState(false);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const currentStepRef = React.useRef<HTMLDivElement>(null);

  // 自动展开已完成和正在执行的步骤
  React.useEffect(() => {
    const shouldExpand = task.steps.filter(step => 
      step.status === 'completed' || step.status === 'running'
    ).map(step => step.id);
    
    setExpandedSteps(prev => {
      const newExpanded = new Set(prev);
      shouldExpand.forEach(id => newExpanded.add(id));
      return newExpanded;
    });
  }, [task.steps]);

  // 根据回放进度计算应该显示的任务状态
  const getPlaybackTaskState = () => {
    if (playbackProgress === 100) {
      return task; // 实时状态
    }

    const totalSteps = task.steps.length;
    const targetStepIndex = Math.floor((playbackProgress / 100) * totalSteps);
    
    const playbackSteps = task.steps.map((step, index) => {
      if (index < targetStepIndex) {
        return { ...step, status: 'completed' as const };
      } else if (index === targetStepIndex) {
        return { ...step, status: 'running' as const };
      } else {
        return { ...step, status: 'pending' as const };
      }
    });

    return {
      ...task,
      steps: playbackSteps,
      currentStepIndex: targetStepIndex,
      progress: playbackProgress,
      status: targetStepIndex >= totalSteps ? 'completed' : 'running'
    };
  };

  const displayTask = getPlaybackTaskState();

  // 计算每步的进度百分比
  const stepProgress = task.steps.length > 0 ? 100 / task.steps.length : 100;

  // 获取当前步骤索引（基于回放进度）
  const getCurrentStepIndex = () => {
    if (playbackProgress === 100) return task.steps.length;
    return Math.floor((playbackProgress / 100) * task.steps.length);
  };

  // 获取有效的步骤进度值数组 [0, 25, 50, 75, 100] for 4 steps
  const getValidProgressValues = () => {
    const values = [];
    for (let i = 0; i <= task.steps.length; i++) {
      values.push((i / task.steps.length) * 100);
    }
    return values;
  };

  // 找到最接近的有效进度值
  const snapToNearestStep = (progress: number) => {
    const validValues = getValidProgressValues();
    let closest = validValues[0];
    let minDiff = Math.abs(progress - closest);
    
    for (const value of validValues) {
      const diff = Math.abs(progress - value);
      if (diff < minDiff) {
        minDiff = diff;
        closest = value;
      }
    }
    return closest;
  };

  // 跳转到指定步骤
  const jumpToStep = (stepIndex: number) => {
    const targetProgress = stepIndex >= task.steps.length ? 100 : (stepIndex / task.steps.length) * 100;
    handleProgressChange(targetProgress);
  };

  // 前进一步
  const stepForward = () => {
    const currentStepIndex = getCurrentStepIndex();
    const nextStepIndex = Math.min(task.steps.length, currentStepIndex + 1);
    jumpToStep(nextStepIndex);
  };

  // 后退一步
  const stepBackward = () => {
    const currentStepIndex = getCurrentStepIndex();
    const prevStepIndex = Math.max(0, currentStepIndex - 1);
    jumpToStep(prevStepIndex);
  };

  const handleProgressChange = (progress: number) => {
    const snappedProgress = snapToNearestStep(progress);
    setPlaybackProgress(snappedProgress);
    setIsPlaybackMode(progress < 100);
  };

  const handleJumpToLive = () => {
    setPlaybackProgress(100);
    setIsPlaybackMode(false);
  };
  
  const toggleStepExpansion = (stepId: string) => {
    const newExpanded = new Set(expandedSteps);
    if (newExpanded.has(stepId)) {
      newExpanded.delete(stepId);
    } else {
      newExpanded.add(stepId);
    }
    setExpandedSteps(newExpanded);
  };

  const handleStepClick = (stepId: string) => {
    // Handle step click logic here
  };

  // 自动滚动到最新内容
  React.useEffect(() => {
    if (isRunning && task.currentStepIndex >= 0 && !isPlaybackMode) {
      // 滚动到当前执行的步骤
      setTimeout(() => {
        currentStepRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      }, 500); // 延迟一点确保DOM更新完成
    }
  }, [task.currentStepIndex, isRunning, isPlaybackMode]);

  // 当有新的步骤完成时，滚动到底部
  React.useEffect(() => {
    const completedCount = displayTask.steps.filter(step => step.status === 'completed').length;
    if (completedCount > 0 && !isPlaybackMode) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'end'
        });
      }, 300);
    }
  }, [displayTask.steps, isPlaybackMode]);

  return (
    <div className="flex-1 flex overflow-hidden">
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* 回放模式提示 */}
        {isPlaybackMode && (
          <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-2">
            <div className="flex items-center justify-between max-w-4xl mx-auto">
              <div className="flex items-center gap-2 text-sm text-yellow-800">
                <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
                <span>回放模式 - 查看任务执行历史</span>
              </div>
              <button
                onClick={handleJumpToLive}
                className="text-sm text-yellow-700 hover:text-yellow-900 underline"
              >
                返回实时
              </button>
            </div>
          </div>
        )}

        {/* Chat Messages Area */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-4xl mx-auto px-4 py-6">
            {/* User Message */}
            <div className="flex justify-end mb-6">
              <div className="max-w-3xl">
                <div className="bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
                  <p className="text-gray-800 text-sm leading-relaxed">
                    {displayTask.description}
                  </p>
                </div>
                <div className="text-xs text-gray-500 mt-1 text-right">
                  {formatTime(displayTask.startTime)}
                </div>
              </div>
            </div>

            {/* AI Response with Task Steps */}
            <div className="flex items-start gap-4 mb-8">
              <div className="flex-shrink-0">
                <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-gray-600" />
                </div>
              </div>
              
              <div className="flex-1 max-w-none">
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-sm font-medium text-gray-900">manus</span>
                  <span className="text-xs text-gray-500">
                    {formatTime(displayTask.startTime)}
                  </span>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    displayTask.status === 'running' ? 'bg-blue-100 text-blue-700' :
                    displayTask.status === 'completed' ? 'bg-green-100 text-green-700' :
                    displayTask.status === 'paused' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>
                    {displayTask.status === 'running' ? '执行中' :
                     displayTask.status === 'completed' ? '已完成' :
                     displayTask.status === 'paused' ? '已暂停' : '未知'}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div className="text-gray-800 text-sm leading-relaxed">
                    <p className="mb-4">
                      好的，我将为您研究 <a href="https://manus.im/app" className="text-blue-600 hover:underline" target="_blank" rel="noopener noreferrer">https://manus.im/app</a> 的前端技术架构和核心技术栈组成。
                    </p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <p className="font-medium">我将按照下列计划进行工作：</p>
                      <button
                        onClick={() => setShowAllSteps(!showAllSteps)}
                        className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 transition-colors"
                      >
                        <span>{showAllSteps ? '收起步骤' : '展开步骤'}</span>
                        {showAllSteps ? (
                          <ChevronUp className="w-3 h-3" />
                        ) : (
                          <ChevronDown className="w-3 h-3" />
                        )}
                      </button>
                    </div>
                    
                    <div className={`space-y-3 transition-all duration-300 ${showAllSteps ? 'opacity-100' : 'opacity-50 max-h-32 overflow-hidden'}`}>
                      {displayTask.steps.map((step, index) => (
                        <div 
                          key={step.id} 
                          id={`step-${step.id}`}
                          ref={index === displayTask.currentStepIndex ? currentStepRef : null}
                        >
                          <TaskStepItem
                            step={step}
                            isActive={index === displayTask.currentStepIndex}
                            stepNumber={index + 1}
                            isExpanded={expandedSteps.has(step.id)}
                            onToggleExpand={() => toggleStepExpansion(step.id)}
                            onStepClick={handleStepClick}
                          />
                        </div>
                      ))}
                    </div>
                    
                    <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                      <p className="text-sm text-blue-800">
                        💡 <strong>提示：</strong> 在我的工作过程中，你可以随时打断我，告诉我新的信息或者调整计划。
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* 滚动锚点 */}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Chat Input */}
        <div className="flex-shrink-0">
          <ChatInput onSendMessage={onSendMessage} />
        </div>
      </div>

      {/* Task Detail Panel */}
      <div className="flex-shrink-0">
        <TaskDetailPanel
          task={displayTask}
          isRunning={isRunning}
          playbackProgress={playbackProgress}
          isPlaybackMode={isPlaybackMode}
          onProgressChange={handleProgressChange}
          onStepForward={stepForward}
          onStepBackward={stepBackward}
          onPause={onPause}
          onResume={onResume}
          onStop={onStop}
          onJumpToLive={handleJumpToLive}
        />
      </div>
    </div>
  );
};

export default AgentTaskView;