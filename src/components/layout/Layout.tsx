import React from 'react';
import Sidebar from './Sidebar';
import MainContent from './MainContent';
import { useChats } from '../../hooks/useChats';

const Layout: React.FC = () => {
  const chatHooks = useChats();

  return (
    <div className="h-screen bg-white overflow-hidden">
      <div className="flex h-full">
        <Sidebar 
          {...chatHooks}
          updateChatTitle={chatHooks.updateChatTitle}
          toggleChatFavorite={chatHooks.toggleChatFavorite}
        />
        <MainContent {...chatHooks} />
      </div>
    </div>
  );
};

export default Layout;