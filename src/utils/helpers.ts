export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const generateChatTitle = (content: string): string => {
  const maxLength = 20;
  const cleaned = content.replace(/[^\u4e00-\u9fa5\w\s]/g, '').trim();
  return cleaned.length > maxLength 
    ? cleaned.slice(0, maxLength) + '...' 
    : cleaned || '新对话';
};

export const formatTime = (date: Date): string => {
  const now = new Date();
  const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
  
  if (diffInHours < 1) {
    return date.toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  } else if (diffInHours < 24) {
    return date.toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  } else if (diffInHours < 168) {
    const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];
    return days[date.getDay()];
  } else {
    return date.toLocaleDateString('zh-CN', { 
      month: 'numeric', 
      day: 'numeric' 
    });
  }
};

export const getChatIconColor = (chatId: string): string => {
  const colors = [
    'bg-blue-500', 
    'bg-gray-600', 
    'bg-purple-500', 
    'bg-green-500', 
    'bg-orange-500', 
    'bg-red-500', 
    'bg-indigo-500', 
    'bg-teal-500'
  ];
  
  const hash = chatId.split('').reduce((acc, char) => {
    return char.charCodeAt(0) + ((acc << 5) - acc);
  }, 0);
  
  return colors[Math.abs(hash) % colors.length];
};

export const truncateText = (text: string, maxLength: number): string => {
  return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
};