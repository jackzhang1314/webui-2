import React, { useState } from 'react';
import { 
  ChevronDown, 
  ChevronUp, 
  Image, 
  Lightbulb, 
  Globe, 
  FileSpreadsheet, 
  GraduationCap, 
  Zap, 
  MoreHorizontal, 
  FileText, 
  Video, 
  Presentation,
  Paperclip,
  Mic,
  Send
} from 'lucide-react';
import Button from '../ui/Button';

interface WelcomeScreenProps {
  onStartChat: (message: string) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStartChat }) => {
  const [showUseCases, setShowUseCases] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('推荐');
  const [inputValue, setInputValue] = useState('');
  const useCasesRef = React.useRef<HTMLDivElement>(null);

  const categories = [
    { name: '推荐', active: true },
    { name: '精选', active: false },
    { name: '研究', active: false },
    { name: '数据', active: false },
    { name: '教育', active: false },
    { name: '生产力', active: false },
    { name: '编程', active: false },
  ];

  const useCases = [
    {
      title: '北美移动手游市场调研与发行策略',
      icon: <Image className="w-4 h-4" />,
      category: '文档'
    },
    {
      title: '生成EST1狮子座Labubu造型',
      icon: <Image className="w-4 h-4" />,
      category: '图片'
    },
    {
      title: '互动教学网站具身智能介绍与可视化图表',
      icon: <Globe className="w-4 h-4" />,
      category: '网页'
    },
    {
      title: '未来世界猫和老鼠动画片20秒视频',
      icon: <Video className="w-4 h-4" />,
      category: '视频'
    },
    {
      title: '地球上生命起源的理论总结报告',
      icon: <FileText className="w-4 h-4" />,
      category: 'PDF'
    },
    {
      title: '为什么Labubu在海外受欢迎的原因分析',
      icon: <Presentation className="w-4 h-4" />,
      category: '幻灯片'
    },
    {
      title: 'Tesla的未来slides制作',
      icon: <Presentation className="w-4 h-4" />,
      category: '幻灯片'
    },
    {
      title: '成都到九寨沟游玩计划制定',
      icon: <FileText className="w-4 h-4" />,
      category: '文档'
    },
    {
      title: '东京23区拟人化女性高清写实风格图片生成',
      icon: <Image className="w-4 h-4" />,
      category: '幻灯片'
    },
    {
      title: '可交互的演示文稿设计',
      icon: <Presentation className="w-4 h-4" />,
      category: '幻灯片'
    },
    {
      title: '音频广告视频制作方案30秒多场景展示',
      icon: <Video className="w-4 h-4" />,
      category: '视频'
    },
    {
      title: '巴西路由器产品研究报告需求',
      icon: <Globe className="w-4 h-4" />,
      category: '网页'
    }
  ];

  const handleUseCaseClick = (title: string) => {
    onStartChat(title);
  };

  const handleToggleUseCases = () => {
    setShowUseCases(!showUseCases);
    
    // 如果是展开状态，延迟滚动到使用案例区域
    if (!showUseCases) {
      setTimeout(() => {
        useCasesRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }, 150); // 等待展开动画开始后再滚动
    }
  };
  return (
    <div className="flex-1 flex flex-col items-center justify-start px-8 py-12 overflow-y-auto">
      <div className="w-full max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-between mb-6">
            <div></div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <span>探索 Manus Basic 用户权益</span>
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>
          
          <h1 className="text-4xl font-light text-gray-800 mb-4">
            你好，li hao
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            我能为你做什么？
          </p>
        </div>

        {/* Input Area */}
        <div className="mb-8">
          <div className="relative">
            <textarea
              placeholder="分配一个任务或提问任何问题"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  if (inputValue.trim()) {
                    onStartChat(inputValue.trim());
                    setInputValue('');
                  }
                }
              }}
              className="w-full h-24 px-4 py-3 pr-16 border border-gray-200 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-700 placeholder-gray-400"
              style={{ fontSize: '16px' }}
            />
            
            <div className="absolute right-3 bottom-3 flex items-center gap-2">
              <Paperclip className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors" />
              <Image className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors" />
              <Mic className="w-4 h-4 text-gray-400 hover:text-gray-600 cursor-pointer transition-colors" />
              <button
                onClick={() => {
                  if (inputValue.trim()) {
                    onStartChat(inputValue.trim());
                    setInputValue('');
                  }
                }}
                disabled={!inputValue.trim()}
                className="p-1 text-blue-500 hover:text-blue-600 disabled:text-gray-300 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4">
            <div className="text-sm text-gray-500">
              所有社区内容均由用户自愿分享，未经同意不会被公开。
            </div>
            
            <div className="flex items-center gap-2">
              <select className="text-sm text-gray-600 bg-transparent border-none focus:outline-none">
                <option>质量</option>
              </select>
              <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                <MoreHorizontal className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center justify-center gap-6 mb-8">
          <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-colors">
            <Image className="w-4 h-4" />
            <span className="text-sm">图片</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-colors">
            <Lightbulb className="w-4 h-4" />
            <span className="text-sm">幻灯片</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-colors">
            <Globe className="w-4 h-4" />
            <span className="text-sm">网页</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-colors">
            <FileSpreadsheet className="w-4 h-4" />
            <span className="text-sm font-medium">电子表格</span>
            <span className="px-2 py-0.5 text-xs bg-green-100 text-green-700 rounded-full">New</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-colors">
            <Zap className="w-4 h-4" />
            <span className="text-sm">可视化</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg transition-colors">
            <span className="text-sm">更多</span>
          </button>
        </div>

        {/* Explore Use Cases Button */}
        <div className="text-center">
          <button
            onClick={handleToggleUseCases}
            className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 transition-colors text-sm"
          >
            <span>探索使用案例</span>
            {showUseCases ? (
              <ChevronUp className="w-4 h-4" />
            ) : (
              <ChevronDown className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Use Cases Section */}
        {showUseCases && (
          <div ref={useCasesRef} className="mt-8 animate-in slide-in-from-top-4 duration-300">
            {/* Category Tabs */}
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center bg-gray-100 rounded-full p-1">
                {categories.map((category) => (
                  <button
                    key={category.name}
                    onClick={() => setSelectedCategory(category.name)}
                    className={`px-4 py-2 text-sm font-medium rounded-full transition-colors ${
                      selectedCategory === category.name
                        ? 'bg-black text-white'
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    {category.name}
                  </button>
                ))}
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Use Cases Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {useCases.map((useCase, index) => (
                <button
                  key={index}
                  onClick={() => handleUseCaseClick(useCase.title)}
                  className="p-4 text-left border border-gray-200 rounded-lg hover:border-gray-300 hover:shadow-sm transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 p-2 bg-gray-50 rounded-lg group-hover:bg-gray-100 transition-colors">
                      {useCase.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-gray-900 mb-1 line-clamp-2">
                        {useCase.title}
                      </h3>
                      <p className="text-xs text-gray-500">{useCase.category}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
            
            {/* 探索更多使用案例按钮 */}
            <div className="text-center mt-8 mb-12">
              <button className="inline-flex items-center gap-2 px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-colors">
                <span>探索更多使用案例</span>
                <ChevronDown className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WelcomeScreen;