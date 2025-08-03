import React, { useState } from 'react';
import { X, Copy, Check, Send, Heart } from 'lucide-react';
import Modal from '../ui/Modal';
import Button from '../ui/Button';

interface InviteFriendsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InviteFriendsModal: React.FC<InviteFriendsModalProps> = ({
  isOpen,
  onClose
}) => {
  const [inviteLink] = useState('https://manus.im/invitation/ON5HI3PSLIMZ');
  const [email, setEmail] = useState('');
  const [linkCopied, setLinkCopied] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(inviteLink);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const handleSendEmail = () => {
    if (email.trim()) {
      // 模拟发送邮件
      setEmailSent(true);
      setEmail('');
      setTimeout(() => setEmailSent(false), 3000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendEmail();
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} className="max-w-md">
      <div className="relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 text-gray-400 hover:text-gray-600 transition-colors z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center pt-6 pb-4">
          <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Heart className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            邀请赚取积分
          </h2>
          <p className="text-gray-600 text-sm">
            分享你的邀请链接给朋友，每人可获得 500 积分。
          </p>
        </div>

        {/* Invite Link Section */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            分享你的邀请链接
          </label>
          <div className="flex items-center gap-2">
            <div className="flex-1 px-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-600">
              {inviteLink}
            </div>
            <Button
              onClick={handleCopyLink}
              variant="primary"
              size="sm"
              icon={linkCopied ? Check : Copy}
              className={`${linkCopied ? 'bg-green-500 hover:bg-green-600' : 'bg-black hover:bg-gray-800'} text-white min-w-[60px]`}
            >
              {linkCopied ? '已复制' : '复制'}
            </Button>
          </div>
        </div>

        {/* Email Invitation Section */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            发送邀请邮件
          </label>
          <div className="flex items-center gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="输入邮箱地址"
              className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
            <Button
              onClick={handleSendEmail}
              disabled={!email.trim() || emailSent}
              variant="secondary"
              size="sm"
              icon={emailSent ? Check : Send}
              className={`${emailSent ? 'bg-green-100 text-green-700' : ''} min-w-[60px]`}
            >
              {emailSent ? '已发送' : '发送'}
            </Button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mb-6">
          <div className="text-center mb-4">
            <p className="text-sm text-gray-500">邀请历史</p>
          </div>
          <div className="flex justify-center gap-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-500">积分</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">0</div>
              <div className="text-sm text-gray-500">推荐</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <button className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
            兑换
          </button>
          <button className="text-sm text-gray-500 hover:text-gray-700 transition-colors flex items-center gap-1">
            邀请历史
            <span className="text-xs">›</span>
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default InviteFriendsModal;