import React, { useState } from 'react';
import { X, Calendar, Clock, Plus } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

interface ScheduledTaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: {
    name: string;
    prompt: string;
    schedule: {
      type: 'once' | 'daily' | 'weekly' | 'monthly';
      date: Date;
      time: string;
    };
    enabled: boolean;
  }) => void;
}

const ScheduledTaskModal: React.FC<ScheduledTaskModalProps> = ({
  isOpen,
  onClose,
  onSave
}) => {
  const [formData, setFormData] = useState({
    name: '',
    prompt: '',
    scheduleType: 'once' as 'once' | 'daily' | 'weekly' | 'monthly',
    date: new Date().toISOString().split('T')[0],
    time: '10:30',
    enabled: true
  });

  const handleSave = () => {
    if (!formData.name.trim() || !formData.prompt.trim()) return;

    const scheduleDate = new Date(`${formData.date}T${formData.time}`);
    
    onSave({
      name: formData.name.trim(),
      prompt: formData.prompt.trim(),
      schedule: {
        type: formData.scheduleType,
        date: scheduleDate,
        time: formData.time
      },
      enabled: formData.enabled
    });

    // Reset form
    setFormData({
      name: '',
      prompt: '',
      scheduleType: 'once',
      date: new Date().toISOString().split('T')[0],
      time: '10:30',
      enabled: true
    });

    onClose();
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      prompt: '',
      scheduleType: 'once',
      date: new Date().toISOString().split('T')[0],
      time: '10:30',
      enabled: true
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={handleCancel} className="max-w-2xl">
      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between p-6 pb-4">
          <h2 className="text-xl font-semibold text-gray-900">添加定时任务</h2>
          <button
            onClick={handleCancel}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <div className="px-6 pb-6 space-y-6">
          {/* Task Enabled Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-gray-900">任务启用</div>
              <div className="text-xs text-gray-500">关闭后，Manus 将暂停此任务。</div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.enabled}
                onChange={(e) => setFormData({ ...formData, enabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
          </div>

          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              名称 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="AI 新闻摘要"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Prompt Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              提示词 <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.prompt}
              onChange={(e) => setFormData({ ...formData, prompt: e.target.value })}
              placeholder="搜索昨天最具影响力的 AI 新闻，并向我发送一份简要摘要。"
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
          </div>

          {/* Schedule Section */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">计划</label>
            <div className="flex items-center gap-4">
              {/* Schedule Type */}
              <select
                value={formData.scheduleType}
                onChange={(e) => setFormData({ ...formData, scheduleType: e.target.value as any })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="once">不重复</option>
                <option value="daily">每天</option>
                <option value="weekly">每周</option>
                <option value="monthly">每月</option>
              </select>

              {/* Date */}
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

              {/* Time */}
              <select
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="09:00">上午 9:00</option>
                <option value="10:00">上午 10:00</option>
                <option value="10:30">上午 10:30</option>
                <option value="11:00">上午 11:00</option>
                <option value="12:00">中午 12:00</option>
                <option value="14:00">下午 2:00</option>
                <option value="15:00">下午 3:00</option>
                <option value="16:00">下午 4:00</option>
                <option value="17:00">下午 5:00</option>
                <option value="18:00">下午 6:00</option>
                <option value="19:00">下午 7:00</option>
                <option value="20:00">下午 8:00</option>
                <option value="21:00">下午 9:00</option>
              </select>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 pt-4">
            <Button
              variant="ghost"
              onClick={handleCancel}
              className="text-gray-600 hover:text-gray-800"
            >
              取消
            </Button>
            <Button
              onClick={handleSave}
              disabled={!formData.name.trim() || !formData.prompt.trim()}
              className="bg-gray-600 hover:bg-gray-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
            >
              保存
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ScheduledTaskModal;