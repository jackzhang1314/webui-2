import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Clock, CheckCircle, XCircle, Loader2, Globe, Eye } from 'lucide-react';
import { TaskStep } from '../../types';
import { formatTime } from '../../utils/helpers';

interface TaskStepItemProps {
  step: TaskStep;
  isActive: boolean;
  stepNumber: number;
  isExpanded?: boolean;
  onToggleExpand?: () => void;
  onStepClick?: (stepId: string) => void;
}

const TaskStepItem: React.FC<TaskStepItemProps> = ({ 
  step, 
  isActive, 
  stepNumber, 
  isExpanded = false,
  onToggleExpand,
  onStepClick
}) => {
  const [localExpanded, setLocalExpanded] = useState(step.status === 'completed' || step.status === 'running');
  const expanded = onToggleExpand ? isExpanded : localExpanded;

  const getStatusIcon = () => {
    switch (step.status) {
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'running':
        return <Loader2 className="w-4 h-4 text-blue-500 animate-spin" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />;
      default:
        return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = () => {
    switch (step.status) {
      case 'completed':
        return 'text-green-600 bg-green-25 border-green-100';
      case 'running':
        return 'text-blue-600 bg-blue-25 border-blue-100 ring-1 ring-blue-100';
      case 'failed':
        return 'text-red-600 bg-red-25 border-red-100';
      default:
        return 'text-gray-600 bg-gray-25 border-gray-100';
    }
  };

  const handleToggle = () => {
    if (onToggleExpand) {
      onToggleExpand();
    } else {
      setLocalExpanded(!localExpanded);
    }
    
    // 通知右侧面板展开
    if (onStepClick) {
      onStepClick(step.id);
    }
  };

  return (
    <div className={`border rounded-lg transition-all duration-200 ${getStatusColor()}`}>
      <div 
        className="p-4 cursor-pointer hover:bg-opacity-80 transition-colors"
        onClick={handleToggle}
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            {getStatusIcon()}
            <span className="text-sm font-medium">
              {stepNumber}. {step.title}
            </span>
          </div>
          
          <div className="ml-auto flex items-center gap-2">
            {step.status === 'running' && (
              <div className="flex items-center gap-1 text-xs text-blue-600">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                <span>进行中</span>
              </div>
            )}
            
            {step.url && (
              <div className="flex items-center gap-1 text-xs text-gray-500">
                <Globe className="w-3 h-3" />
                <span>正在浏览</span>
              </div>
            )}
            
            {expanded ? (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronRight className="w-4 h-4 text-gray-400" />
            )}
          </div>
        </div>
      </div>

      {expanded && (
        <div className="px-4 pb-4 border-t border-current border-opacity-20 animate-in slide-in-from-top-4 duration-200">
          <div className="pt-3 space-y-3">
            {step.description && (
              <p className="text-sm text-gray-600 leading-relaxed">
                {step.description}
              </p>
            )}
            
            {step.url && (
              <div className="flex items-center gap-2 text-sm bg-white bg-opacity-50 rounded-lg p-3">
                <Globe className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="text-gray-500">正在浏览：</span>
                  <a 
                    href={step.url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline ml-2 break-all"
                  >
                    {step.url}
                  </a>
                </div>
                <Eye className="w-4 h-4 text-gray-400 flex-shrink-0" />
              </div>
            )}
            
            {step.details && (
              <div className="text-sm text-gray-600 bg-white bg-opacity-50 rounded-lg p-3">
                <div className="font-medium mb-2">执行详情：</div>
                <div className="whitespace-pre-wrap">{step.details}</div>
              </div>
            )}
            
            {step.startTime && (
              <div className="text-xs text-gray-500 flex items-center gap-4">
                <span>开始：{formatTime(step.startTime)}</span>
                {step.endTime && (
                  <span>完成：{formatTime(step.endTime)}</span>
                )}
                {step.status === 'running' && step.startTime && (
                  <span>已运行：{Math.floor((Date.now() - step.startTime.getTime()) / 1000)}秒</span>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskStepItem;