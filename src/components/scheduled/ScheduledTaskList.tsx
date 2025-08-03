import React from 'react';
import { Calendar, Clock, MoreHorizontal, Play, Pause, Trash2, Plus } from 'lucide-react';
import { ScheduledTask } from '../../types';
import { formatTime } from '../../utils/helpers';

interface ScheduledTaskListProps {
  tasks: ScheduledTask[];
  onToggleTask: (taskId: string) => void;
  onDeleteTask: (taskId: string) => void;
  onRunTask: (taskId: string) => void;
  onCreateTask: () => void;
}

const ScheduledTaskList: React.FC<ScheduledTaskListProps> = ({
  tasks,
  onToggleTask,
  onDeleteTask,
  onRunTask,
  onCreateTask
}) => {
  const [showContextMenu, setShowContextMenu] = React.useState<string | null>(null);
  const [contextMenuPosition, setContextMenuPosition] = React.useState({ x: 0, y: 0 });

  const handleContextMenu = (e: React.MouseEvent, taskId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setContextMenuPosition({ x: e.clientX, y: e.clientY });
    setShowContextMenu(taskId);
  };

  const formatScheduleText = (task: ScheduledTask) => {
    const { schedule } = task;
    const date = new Date(schedule.date);
    const time = schedule.time;
    
    switch (schedule.type) {
      case 'once':
        return `${date.toLocaleDateString('zh-CN')} ${time}`;
      case 'daily':
        return `每天 ${time}`;
      case 'weekly':
        const weekday = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'][date.getDay()];
        return `每${weekday} ${time}`;
      case 'monthly':
        return `每月${date.getDate()}日 ${time}`;
      default:
        return `${date.toLocaleDateString('zh-CN')} ${time}`;
    }
  };

  const getNextRunText = (task: ScheduledTask) => {
    const now = new Date();
    const nextRun = new Date(task.nextRun);
    const diffHours = (nextRun.getTime() - now.getTime()) / (1000 * 60 * 60);
    
    if (diffHours < 24) {
      return `${Math.ceil(diffHours)}小时后`;
    } else {
      const diffDays = Math.ceil(diffHours / 24);
      return `${diffDays}天后`;
    }
  };

  // Close context menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => setShowContextMenu(null);
    if (showContextMenu) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [showContextMenu]);

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Calendar className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          安排未来的任务，让 Manus
        </h3>
        <p className="text-gray-500 mb-6">
          按时处理您的日常事务。
        </p>
        <button
          onClick={onCreateTask}
          className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
        >
          <Plus className="w-4 h-4" />
          新建定时计划
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="space-y-3">
        {tasks.map((task) => (
          <div
            key={task.id}
            onContextMenu={(e) => handleContextMenu(e, task.id)}
            className="p-4 border border-gray-200 rounded-lg hover:border-gray-300 transition-colors"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="font-medium text-gray-900 truncate">{task.name}</h3>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                    task.enabled 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-gray-100 text-gray-500'
                  }`}>
                    {task.enabled ? '已启用' : '已暂停'}
                  </div>
                </div>
                
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {task.prompt}
                </p>
                
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    <span>{formatScheduleText(task)}</span>
                  </div>
                  {task.enabled && (
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      <span>下次运行: {getNextRunText(task)}</span>
                    </div>
                  )}
                  {task.lastRun && (
                    <div className="flex items-center gap-1">
                      <span>上次运行: {formatTime(task.lastRun)}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setContextMenuPosition({ 
                    x: e.currentTarget.getBoundingClientRect().right, 
                    y: e.currentTarget.getBoundingClientRect().top 
                  });
                  setShowContextMenu(task.id);
                }}
                className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Context Menu */}
      {showContextMenu && (
        <div
          className="fixed bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50 min-w-[140px]"
          style={{
            left: Math.min(contextMenuPosition.x, window.innerWidth - 160),
            top: Math.min(contextMenuPosition.y, window.innerHeight - 150),
          }}
        >
          <button
            onClick={() => {
              onRunTask(showContextMenu);
              setShowContextMenu(null);
            }}
            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
          >
            <Play className="w-4 h-4" />
            立即运行
          </button>
          
          <button
            onClick={() => {
              onToggleTask(showContextMenu);
              setShowContextMenu(null);
            }}
            className="w-full px-4 py-2 text-left text-sm text-gray-700 hover:bg-gray-50 flex items-center gap-3"
          >
            {tasks.find(t => t.id === showContextMenu)?.enabled ? (
              <>
                <Pause className="w-4 h-4" />
                暂停任务
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                启用任务
              </>
            )}
          </button>
          
          <hr className="my-1 border-gray-100" />
          
          <button
            onClick={() => {
              onDeleteTask(showContextMenu);
              setShowContextMenu(null);
            }}
            className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 flex items-center gap-3"
          >
            <Trash2 className="w-4 h-4" />
            删除
          </button>
        </div>
      )}
    </>
  );
};

export default ScheduledTaskList;