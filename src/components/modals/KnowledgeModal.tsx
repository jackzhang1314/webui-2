import React, { useState } from 'react';
import { X, Plus, Lightbulb, ArrowLeft } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

interface KnowledgeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const KnowledgeModal: React.FC<KnowledgeModalProps> = ({
  isOpen,
  onClose
}) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    usage: '',
    content: '',
    enabled: true
  });

  const handleAddKnowledge = () => {
    setShowAddForm(true);
  };

  const handleBack = () => {
    setShowAddForm(false);
    setFormData({
      name: '',
      usage: '',
      content: '',
      enabled: true
    });
  };

  const handleSave = () => {
    // 保存知识逻辑
    console.log('保存知识:', formData);
    handleBack();
    onClose();
  };

  const handleCancel = () => {
    handleBack();
  };

  const handleClose = () => {
    setShowAddForm(false);
    setFormData({
      name: '',
      usage: '',
      content: '',
      enabled: true
    });
    onClose();
  };

  if (!showAddForm) {
    // 知识列表界面
    return (
      <Modal isOpen={isOpen} onClose={handleClose} className="max-w-7xl w-[95vw] mx-4 max-h-[90vh]">
        <div className="relative">
          {/* Header */}
          <div className="flex items-center justify-between p-10 pb-8">
            <h2 className="text-xl font-semibold text-gray-900">知识</h2>
            <button
              onClick={handleClose}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Description */}
          <div className="px-10 pb-8">
            <p className="text-sm text-gray-600">
              知识使 Manus 能够了解您的偏好和特定任务的最佳实践。Manus 会在需要时自动回忆相关知识，支持最多20条。
            </p>
          </div>

          {/* Add Knowledge Button */}
          <div className="px-10 pb-8">
            <Button
              onClick={handleAddKnowledge}
              className="bg-black hover:bg-gray-800 text-white"
              icon={Plus}
            >
              添加知识
            </Button>
          </div>

          {/* Table Header */}
          <div className="px-10 pb-8">
            <div className="grid grid-cols-5 gap-4 text-sm font-medium text-gray-500 border-b border-gray-200 pb-2">
              <div>名称</div>
              <div>内容</div>
              <div>创建于</div>
              <div>状态</div>
              <div>操作</div>
            </div>
          </div>

          {/* Empty State */}
          <div className="px-10 py-20">
            <div className="text-center">
              <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-6 h-6 text-gray-400" />
              </div>
              <p className="text-gray-500 text-sm">暂无知识</p>
            </div>
          </div>
        </div>
      </Modal>
    );
  }

  // 添加知识表单界面
  return (
    <Modal isOpen={isOpen} onClose={handleClose} className="max-w-7xl w-[95vw] mx-4 max-h-[90vh]">
      <div className="relative">
        {/* Header */}
        <div className="flex items-center justify-between p-10 pb-8">
          <div className="flex items-center gap-3">
            <button
              onClick={handleBack}
              className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h2 className="text-xl font-semibold text-gray-900">添加知识</h2>
          </div>
          <button
            onClick={handleClose}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <div className="px-10 pb-6 space-y-6 overflow-y-auto flex-1">
          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              名称 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="知识名称"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Usage Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Manus 会在...时使用此知识 <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.usage}
              onChange={(e) => setFormData({ ...formData, usage: e.target.value })}
              placeholder="何时使用此知识"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Content Field */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              内容 <span className="text-red-500">*</span>
            </label>
            <textarea
              value={formData.content}
              onChange={(e) => setFormData({ ...formData, content: e.target.value })}
              placeholder="知识内容"
              rows={8}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none min-h-[200px] max-h-[300px]"
            />
          </div>

          {/* Status Toggle */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-700">状态</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={formData.enabled}
                onChange={(e) => setFormData({ ...formData, enabled: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
            </label>
            <span className="text-sm text-gray-600">已启用</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-end gap-4 px-10 py-4 border-t border-gray-200 flex-shrink-0">
          <Button
            variant="ghost"
            onClick={handleCancel}
            className="text-gray-600 hover:text-gray-800"
          >
            取消
          </Button>
          <Button
            onClick={handleSave}
            disabled={!formData.name.trim() || !formData.usage.trim() || !formData.content.trim()}
            className="bg-gray-600 hover:bg-gray-700 text-white disabled:opacity-50 disabled:cursor-not-allowed"
          >
            保存
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default KnowledgeModal;