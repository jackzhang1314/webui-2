import React from 'react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

interface DeleteConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  chatTitle: string;
}

const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  chatTitle
}) => {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="确定要删除该任务吗？">
      <div className="space-y-4">
        <p className="text-gray-600 text-sm leading-relaxed">
          如果该任务包含已发布的 Manus Space 网站，删除任务后，该网站也将被删除且无法访问。
        </p>
        
        <div className="flex items-center gap-3 justify-end pt-2">
          <Button
            variant="ghost"
            onClick={onClose}
            className="text-gray-600 hover:text-gray-800"
          >
            取消
          </Button>
          <Button
            variant="primary"
            onClick={handleConfirm}
            className="bg-red-500 hover:bg-red-600 focus:ring-red-500"
          >
            删除
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteConfirmModal;