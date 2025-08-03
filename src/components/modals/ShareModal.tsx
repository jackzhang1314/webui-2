import React, { useState } from 'react';
import { Check, Copy, Globe, Lock } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  chatTitle: string;
  chatId: string;
}

const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  chatTitle,
  chatId
}) => {
  const [shareType, setShareType] = useState<'private' | 'public'>('private');
  const [copied, setCopied] = useState(false);
  
  const shareUrl = `https://manus.im/chat/${chatId}`;
  
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleShare = () => {
    // 实际的分享逻辑
    console.log('分享任务:', chatTitle, '类型:', shareType);
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="分享此任务的回放" className="max-w-lg">
      <div className="space-y-6">
        {/* 分享选项 */}
        <div className="space-y-3">
          <button
            onClick={() => setShareType('private')}
            className={`w-full p-4 rounded-xl border-2 transition-colors text-left ${
              shareType === 'private' 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-900 rounded-full flex items-center justify-center">
                <Lock className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-900">仅限自己</span>
                  {shareType === 'private' && (
                    <Check className="w-4 h-4 text-blue-500" />
                  )}
                </div>
                <p className="text-sm text-gray-500">仅自己可见</p>
              </div>
            </div>
          </button>

          <button
            onClick={() => setShareType('public')}
            className={`w-full p-4 rounded-xl border-2 transition-colors text-left ${
              shareType === 'public' 
                ? 'border-blue-500 bg-blue-50' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <Globe className="w-5 h-5 text-gray-600" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-gray-900">公开访问</span>
                  {shareType === 'public' && (
                    <Check className="w-4 h-4 text-blue-500" />
                  )}
                </div>
                <p className="text-sm text-gray-500">任何有链接的人都可以查看</p>
              </div>
            </div>
          </button>
        </div>

        {/* 分享按钮 */}
        <Button
          onClick={handleShare}
          className="w-full bg-black hover:bg-gray-800 text-white"
        >
          分享
        </Button>

        {/* 免责声明 */}
        <div className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg">
          <div className="w-4 h-4 rounded-full border border-gray-400 flex items-center justify-center mt-0.5">
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full" />
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">
            请勿在未经许可的情况下分享个人信息或第三方内容，请参阅我们的
            <button className="text-blue-600 hover:underline">服务条款</button>。
          </p>
        </div>

        {/* 复制链接 */}
        <div className="border-t pt-4">
          <p className="text-sm font-medium text-gray-900 mb-2">查看此任务中的所有文件</p>
          <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
            <span className="flex-1 text-sm text-gray-600 truncate">{shareUrl}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              icon={copied ? Check : Copy}
              className={copied ? 'text-green-600' : 'text-gray-500'}
            >
              {copied ? '已复制' : '复制'}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default ShareModal;