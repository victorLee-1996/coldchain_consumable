import React from 'react';

const ProcessNode = ({ 
  icon, 
  title, 
  subtitle, 
  description, 
  target, 
  isLast = false,
  onClick
}) => {
  return (
    <div className="flex items-center overflow-visible">
      <div className="flex flex-col items-center relative overflow-visible">
        {/* 流程节点 - 确保悬浮时完全显示，不被遮挡 */}
        <div 
          className="w-[110px] h-[110px] bg-gradient-to-br from-blue-500 to-blue-600 rounded-[18px] flex flex-col items-center justify-center transition-all duration-300 cursor-pointer relative z-[1] hover:z-[9999] hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/30 overflow-visible"
          onClick={onClick}
        >
          <i className={`${icon} text-white text-[24px] mb-[6px] w-[28px] h-[28px] flex items-center justify-center`}></i>
          <span className="text-white text-[11px] font-medium text-center leading-[13px] px-[6px]">
            {title}
          </span>
        </div>
        
        {/* 目标用户 - 确保不干扰悬浮效果 */}
        <div className="mt-[10px] px-[14px] py-[4px] bg-gray-100 rounded-[10px] relative z-[0]">
          <span className="text-gray-600 text-[10px]">面向{target}</span>
        </div>
        
        {/* 详细描述 - 确保不干扰悬浮效果 */}
        <div className="mt-[6px] w-[130px] text-center relative z-[0]">
          <p className="text-gray-700 text-[10px] leading-[14px]">{description}</p>
        </div>

        {/* 查看详情按钮 */}
        <div className="mt-[8px] relative z-[0]">
          <button
            onClick={onClick}
            className="flex items-center px-[12px] py-[6px] bg-white border border-blue-200 hover:border-blue-400 rounded-[8px] transition-all duration-300 hover:shadow-md hover:scale-105 group"
          >
            <i className="fas fa-eye text-blue-500 text-[10px] mr-[4px] w-[12px] h-[12px] flex items-center justify-center group-hover:text-blue-600"></i>
            <span className="text-blue-600 text-[10px] font-medium group-hover:text-blue-700">查看详情</span>
          </button>
        </div>
      </div>
      
      {/* 优化的连接箭头 - 添加色彩流动动画效果 */}
      {!isLast && (
        <div className="flex items-center mx-[18px] relative z-[0] group">
          {/* 流动动画样式 */}
          <style jsx>{`
            @keyframes colorFlow {
              0% {
                background: linear-gradient(90deg, 
                  rgba(59, 130, 246, 0.8) 0%, 
                  rgba(99, 102, 241, 0.9) 10%, 
                  rgba(139, 92, 246, 1) 20%, 
                  rgba(59, 130, 246, 0.8) 30%, 
                  rgba(34, 197, 94, 0.7) 40%, 
                  rgba(59, 130, 246, 0.8) 50%, 
                  rgba(99, 102, 241, 0.9) 60%, 
                  rgba(139, 92, 246, 1) 70%, 
                  rgba(59, 130, 246, 0.8) 80%, 
                  rgba(34, 197, 94, 0.7) 90%, 
                  rgba(59, 130, 246, 0.8) 100%
                );
                background-size: 200% 100%;
                background-position: -100% 0;
              }
              100% {
                background: linear-gradient(90deg, 
                  rgba(59, 130, 246, 0.8) 0%, 
                  rgba(99, 102, 241, 0.9) 10%, 
                  rgba(139, 92, 246, 1) 20%, 
                  rgba(59, 130, 246, 0.8) 30%, 
                  rgba(34, 197, 94, 0.7) 40%, 
                  rgba(59, 130, 246, 0.8) 50%, 
                  rgba(99, 102, 241, 0.9) 60%, 
                  rgba(139, 92, 246, 1) 70%, 
                  rgba(59, 130, 246, 0.8) 80%, 
                  rgba(34, 197, 94, 0.7) 90%, 
                  rgba(59, 130, 246, 0.8) 100%
                );
                background-size: 200% 100%;
                background-position: 100% 0;
              }
            }
            
            @keyframes arrowGlow {
              0%, 100% {
                filter: drop-shadow(0 0 2px rgba(59, 130, 246, 0.3));
              }
              50% {
                filter: drop-shadow(0 0 8px rgba(139, 92, 246, 0.6));
              }
            }
            
            @keyframes flowingDots {
              0% {
                transform: translateX(-10px);
                opacity: 0;
              }
              50% {
                opacity: 1;
              }
              100% {
                transform: translateX(60px);
                opacity: 0;
              }
            }
            
            .color-flow {
              animation: colorFlow 2.5s ease-in-out infinite;
            }
            
            .arrow-glow {
              animation: arrowGlow 2.5s ease-in-out infinite;
            }
            
            .flowing-dot {
              animation: flowingDots 2s linear infinite;
            }
            
            .flowing-dot:nth-child(2) {
              animation-delay: 0.3s;
            }
            
            .flowing-dot:nth-child(3) {
              animation-delay: 0.6s;
            }
            
            .flowing-dot:nth-child(4) {
              animation-delay: 0.9s;
            }
          `}</style>
          
          {/* 主箭头容器 */}
          <div className="relative flex items-center">
            {/* 箭头主体 - 添加色彩流动效果 */}
            <div className="w-[45px] h-[4px] bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 rounded-[2px] shadow-sm relative overflow-hidden color-flow">
              {/* 添加光泽效果 */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white to-transparent opacity-40"></div>
              
              {/* 流动的光点效果 */}
              <div className="absolute top-[1px] left-0 w-[3px] h-[2px] bg-white rounded-full opacity-80 flowing-dot"></div>
              <div className="absolute top-[1px] left-0 w-[2px] h-[2px] bg-cyan-300 rounded-full opacity-60 flowing-dot"></div>
              <div className="absolute top-[1px] left-0 w-[2px] h-[2px] bg-purple-300 rounded-full opacity-70 flowing-dot"></div>
              <div className="absolute top-[1px] left-0 w-[1px] h-[2px] bg-green-300 rounded-full opacity-50 flowing-dot"></div>
            </div>
            
            {/* 箭头头部 - 添加发光效果 */}
            <div className="relative ml-[2px] arrow-glow">
              {/* 箭头阴影 */}
              <div className="absolute top-[1px] left-[1px] w-0 h-0 border-l-[8px] border-l-blue-300 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent opacity-30"></div>
              {/* 箭头主体 */}
              <div className="w-0 h-0 border-l-[8px] border-l-blue-600 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent relative">
                {/* 箭头高光 */}
                <div className="absolute top-[-3px] left-[-6px] w-0 h-0 border-l-[4px] border-l-blue-300 border-t-[3px] border-t-transparent border-b-[3px] border-b-transparent"></div>
              </div>
            </div>
            
            {/* 装饰性小圆点 - 增强动画效果 */}
            <div className="absolute -top-[8px] left-[15px] w-[3px] h-[3px] bg-blue-400 rounded-full opacity-60 animate-pulse"></div>
            <div className="absolute -bottom-[8px] left-[25px] w-[2px] h-[2px] bg-blue-300 rounded-full opacity-40 animate-pulse" style={{animationDelay: '0.5s'}}></div>
            
            {/* 流动轨迹线 */}
            <div className="absolute top-[-1px] left-0 w-[45px] h-[6px] pointer-events-none">
              <div className="absolute top-[2px] left-0 w-[8px] h-[2px] bg-gradient-to-r from-cyan-400 to-transparent rounded-full opacity-0 group-hover:opacity-60 transition-opacity duration-300 flowing-dot"></div>
            </div>
            
            {/* 悬浮时的额外效果 */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-blue-600 rounded-[2px] opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProcessNode;