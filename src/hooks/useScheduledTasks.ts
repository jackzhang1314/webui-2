import { useState, useCallback } from 'react';
import { ScheduledTask } from '../types';
import { generateId } from '../utils/helpers';

export const useScheduledTasks = () => {
  const [scheduledTasks, setScheduledTasks] = useState<ScheduledTask[]>([]);

  const createScheduledTask = useCallback((taskData: {
    name: string;
    prompt: string;
    schedule: {
      type: 'once' | 'daily' | 'weekly' | 'monthly';
      date: Date;
      time: string;
    };
    enabled: boolean;
  }) => {
    const newTask: ScheduledTask = {
      id: generateId(),
      name: taskData.name,
      prompt: taskData.prompt,
      schedule: taskData.schedule,
      enabled: taskData.enabled,
      createdAt: new Date(),
      nextRun: calculateNextRun(taskData.schedule)
    };

    setScheduledTasks(prev => [newTask, ...prev]);
    return newTask.id;
  }, []);

  const toggleTask = useCallback((taskId: string) => {
    setScheduledTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { 
            ...task, 
            enabled: !task.enabled,
            nextRun: !task.enabled ? calculateNextRun(task.schedule) : task.nextRun
          }
        : task
    ));
  }, []);

  const deleteTask = useCallback((taskId: string) => {
    setScheduledTasks(prev => prev.filter(task => task.id !== taskId));
  }, []);

  const runTask = useCallback((taskId: string) => {
    setScheduledTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { 
            ...task, 
            lastRun: new Date(),
            nextRun: calculateNextRun(task.schedule)
          }
        : task
    ));
    
    // Here you would trigger the actual task execution
    const task = scheduledTasks.find(t => t.id === taskId);
    if (task) {
      console.log('Running scheduled task:', task.name, task.prompt);
      // You could integrate this with your chat system or agent task system
    }
  }, [scheduledTasks]);

  return {
    scheduledTasks,
    createScheduledTask,
    toggleTask,
    deleteTask,
    runTask
  };
};

// Helper function to calculate next run time
function calculateNextRun(schedule: ScheduledTask['schedule']): Date {
  const now = new Date();
  const [hours, minutes] = schedule.time.split(':').map(Number);
  
  let nextRun = new Date(schedule.date);
  nextRun.setHours(hours, minutes, 0, 0);
  
  switch (schedule.type) {
    case 'once':
      return nextRun;
      
    case 'daily':
      if (nextRun <= now) {
        nextRun.setDate(nextRun.getDate() + 1);
      }
      return nextRun;
      
    case 'weekly':
      while (nextRun <= now) {
        nextRun.setDate(nextRun.getDate() + 7);
      }
      return nextRun;
      
    case 'monthly':
      while (nextRun <= now) {
        nextRun.setMonth(nextRun.getMonth() + 1);
      }
      return nextRun;
      
    default:
      return nextRun;
  }
}