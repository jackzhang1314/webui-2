import { useState, useCallback } from 'react';

export const useAI = () => {
  const [isLoading, setIsLoading] = useState(false);

  const generateResponse = useCallback(async (message: string): Promise<string> => {
    setIsLoading(true);
    
    // Simulate AI processing time
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    // Mock AI responses based on keywords
    let response = '感谢您的问题。我正在为您准备详细的回答...';
    
    if (message.includes('谷歌') || message.includes('Google')) {
      response = `关于谷歌相关的问题，我来为您详细解答。

<h3 class="text-lg font-semibold mt-4 mb-2">核心要点</h3>

基于您的问题，我为您整理了以下关键信息：

1. **功能特性**：这是一个重要的数字营销工具
2. **应用场景**：广泛应用于在线广告和转化跟踪
3. **技术实现**：通过先进的数据处理和隐私保护技术实现

<h3 class="text-lg font-semibold mt-4 mb-2">详细说明</h3>

让我为您进一步解释相关的技术细节和实际应用方法...`;
    } else if (message.includes('如何') || message.includes('怎么')) {
      response = `我来为您提供详细的操作指南：

<h3 class="text-lg font-semibold mt-4 mb-2">步骤说明</h3>

1. **第一步**：准备必要的工具和资源
2. **第二步**：按照标准流程进行配置
3. **第三步**：测试和验证结果
4. **第四步**：优化和持续改进

<h3 class="text-lg font-semibold mt-4 mb-2">注意事项</h3>

在实施过程中，请特别注意以下几点...`;
    } else if (message.includes('什么') || message.includes('介绍')) {
      response = `让我为您详细介绍这个概念：

<h3 class="text-lg font-semibold mt-4 mb-2">基本定义</h3>

这是一个在当前技术环境下非常重要的概念，具有以下特点：

- **核心功能**：提供高效的解决方案
- **应用范围**：覆盖多个行业和场景
- **技术优势**：采用最新的技术标准

<h3 class="text-lg font-semibold mt-4 mb-2">实际应用</h3>

在实际使用中，它能够帮助用户实现更好的效果...`;
    }
    
    setIsLoading(false);
    return response;
  }, []);

  return {
    generateResponse,
    isLoading
  };
};