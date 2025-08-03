export interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface Chat {
  id: string;
  title: string;
  messages: Message[];
  createdAt: Date;
  updatedAt: Date;
  isFavorited?: boolean;
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
  points: number;
}

export interface TaskStep {
  id: string;
  title: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  description?: string;
  url?: string;
  screenshot?: string;
  startTime?: Date;
  endTime?: Date;
  details?: string;
}

export interface AgentTask {
  id: string;
  title: string;
  description: string;
  status: 'running' | 'paused' | 'completed' | 'failed';
  steps: TaskStep[];
  currentStepIndex: number;
  startTime: Date;
  estimatedDuration?: number;
  progress: number;
}

export interface ScheduledTask {
  id: string;
  name: string;
  prompt: string;
  schedule: {
    type: 'once' | 'daily' | 'weekly' | 'monthly';
    date: Date;
    time: string;
  };
  enabled: boolean;
  createdAt: Date;
  lastRun?: Date;
  nextRun: Date;
}