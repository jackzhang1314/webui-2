import { useState, useCallback, useEffect } from 'react';
import { AgentTask, TaskStep } from '../types';
import { generateId } from '../utils/helpers';

export const useAgentTask = () => {
  const [currentTask, setCurrentTask] = useState<AgentTask | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const createTask = useCallback((title: string, description: string, steps: Omit<TaskStep, 'id' | 'status'>[]) => {
    const taskSteps: TaskStep[] = steps.map((step, index) => ({
      ...step,
      id: generateId(),
      status: index === 0 ? 'running' : 'pending',
      startTime: index === 0 ? new Date() : undefined
    }));

    const newTask: AgentTask = {
      id: generateId(),
      title,
      description,
      status: 'running',
      steps: taskSteps,
      currentStepIndex: 0,
      startTime: new Date(),
      progress: 0
    };

    setCurrentTask(newTask);
    setIsRunning(true);
    return newTask;
  }, []);

  const updateStepStatus = useCallback((stepId: string, status: TaskStep['status'], details?: string) => {
    setCurrentTask(prev => {
      if (!prev) return prev;

      const updatedSteps = prev.steps.map(step => {
        if (step.id === stepId) {
          return {
            ...step,
            status,
            details,
            endTime: status === 'completed' || status === 'failed' ? new Date() : step.endTime
          };
        }
        return step;
      });

      const currentStepIndex = updatedSteps.findIndex(step => step.status === 'running');
      const completedSteps = updatedSteps.filter(step => step.status === 'completed').length;
      const progress = (completedSteps / updatedSteps.length) * 100;

      return {
        ...prev,
        steps: updatedSteps,
        currentStepIndex: currentStepIndex >= 0 ? currentStepIndex : prev.currentStepIndex,
        progress
      };
    });
  }, []);

  const moveToNextStep = useCallback(() => {
    setCurrentTask(prev => {
      if (!prev) return prev;

      const currentStep = prev.steps[prev.currentStepIndex];
      if (currentStep) {
        const updatedSteps = prev.steps.map((step, index) => {
          if (index === prev.currentStepIndex) {
            return { 
              ...step, 
              status: 'completed' as const, 
              endTime: new Date(),
              details: step.details || generateStepDetails(step.title, index)
            };
          } else if (index === prev.currentStepIndex + 1) {
            return { 
              ...step, 
              status: 'running' as const, 
              startTime: new Date() 
            };
          }
          return step;
        });

        const newCurrentStepIndex = prev.currentStepIndex + 1;
        const completedSteps = updatedSteps.filter(step => step.status === 'completed').length;
        const progress = (completedSteps / updatedSteps.length) * 100;

        const isCompleted = newCurrentStepIndex >= prev.steps.length;

        return {
          ...prev,
          steps: updatedSteps,
          currentStepIndex: newCurrentStepIndex,
          progress,
          status: isCompleted ? 'completed' : 'running'
        };
      }

      return prev;
    });
  }, []);

  // 生成步骤详情的辅助函数
  const generateStepDetails = (title: string, index: number) => {
    const details = [
      `已完成 ${title}\n\n访问网站后，只显示登录页面，没有找到前端技术架构的详细信息。我需要进一步分析技术栈组成。\n\n下一步计划检查首页源代码，分析技术架构。`,
      `已完成 ${title}\n\n通过检查网页源代码和开发者工具，发现该网站使用了以下技术栈：\n- React 18.x\n- TypeScript\n- Tailwind CSS\n- Vite 构建工具\n\n正在进一步分析组件架构和状态管理方案。`,
      `已完成 ${title}\n\n整理了完整的技术栈信息：\n- 前端框架：React + TypeScript\n- 样式方案：Tailwind CSS\n- 构建工具：Vite\n- 状态管理：React Hooks\n- 图标库：Lucide React\n\n准备生成最终分析报告。`,
      `已完成 ${title}\n\n已生成完整的技术架构分析报告，包含：\n- 技术栈组成详情\n- 架构设计分析\n- 性能优化建议\n- 最佳实践总结\n\n分析任务已全部完成。`
    ];
    return details[index] || `已完成 ${title}`;
  };

  const pauseTask = useCallback(() => {
    setCurrentTask(prev => prev ? { ...prev, status: 'paused' } : prev);
    setIsRunning(false);
  }, []);

  const resumeTask = useCallback(() => {
    setCurrentTask(prev => prev ? { ...prev, status: 'running' } : prev);
    setIsRunning(true);
  }, []);

  const stopTask = useCallback(() => {
    setCurrentTask(null);
    setIsRunning(false);
  }, []);

  // 模拟任务执行
  useEffect(() => {
    if (!currentTask || !isRunning || currentTask.status !== 'running') return;

    const interval = setInterval(() => {
      if (currentTask.currentStepIndex < currentTask.steps.length) {
        moveToNextStep();
      } else {
        setIsRunning(false);
      }
    }, 3000 + Math.random() * 2000); // 3-5秒随机间隔

    return () => clearInterval(interval);
  }, [currentTask, isRunning, moveToNextStep]);

  return {
    currentTask,
    isRunning,
    createTask,
    updateStepStatus,
    moveToNextStep,
    pauseTask,
    resumeTask,
    stopTask
  };
};