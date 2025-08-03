import React from 'react';
import { ChevronRight, Home, HelpCircle, MapPin, Smartphone, Users, Lightbulb } from 'lucide-react';
import Avatar from '../ui/Avatar';
import InviteFriendsModal from '../modals/InviteFriendsModal';
import KnowledgeModal from '../modals/KnowledgeModal';
import { MOCK_USER } from '../../constants';

const UserProfile: React.FC = () => {
  const [showInviteModal, setShowInviteModal] = React.useState(false);
  const [showKnowledgeModal, setShowKnowledgeModal] = React.useState(false);

  const handleInviteClick = () => {
    setShowInviteModal(true);
  };

  const handleKnowledgeClick = () => {
    setShowKnowledgeModal(true);
  };

  return (
    <>
      <div className="border-t border-gray-200">
        {/* Share Section */}
        <div className="p-4">
          <div 
            onClick={handleInviteClick}
            className="flex items-center gap-3 p-3 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-gray-200 cursor-pointer hover:from-blue-100 hover:to-purple-100 transition-colors"
          >
            <Avatar size="md" fallback="M" />
            
            <div className="flex-1">
              <p className="text-sm font-medium text-gray-900">
                与好友分享 Manus
              </p>
              <p className="text-xs text-gray-600">
                夺得 {MOCK_USER.points} 积分
              </p>
            </div>
            
            <ChevronRight className="w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* Navigation */}
        <div className="p-4">
          <div className="flex items-center justify-around text-gray-500">
            <button className="p-2 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              <Home className="w-5 h-5" />
            </button>
            <button className="p-2 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              <HelpCircle className="w-5 h-5" />
            </button>
            <button 
              onClick={handleKnowledgeClick}
              className="p-2 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors relative"
            >
              <Lightbulb className="w-5 h-5" />
              {/* 知识提示标签 */}
              <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                知识
              </div>
            </button>
            <button className="p-2 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              <MapPin className="w-5 h-5" />
            </button>
            <button className="p-2 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              <Smartphone className="w-5 h-5" />
            </button>
            <button className="p-2 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
              <Users className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Invite Friends Modal */}
      <InviteFriendsModal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
      />

      {/* Knowledge Modal */}
      <KnowledgeModal
        isOpen={showKnowledgeModal}
        onClose={() => setShowKnowledgeModal(false)}
      />
    </>
  );
};

export default UserProfile;