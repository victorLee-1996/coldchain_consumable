
import React, { useState } from 'react';
import ProcessNode from './components/ProcessNode';
import Modal from './components/Modal';

const App = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [personalizedModalOpen, setPersonalizedModalOpen] = useState(false);
  const [dataAnalysisModalOpen, setDataAnalysisModalOpen] = useState(false); // 新增数据分析弹窗状态

  const processData = [
    {
      id: 1,
      icon: "fas fa-cogs",
      title: "京东标准耗材推荐能力",
      target: "销售",
      description: "基于大数据分析和智能算法，提供智能化的标准耗材推荐方案"
    },
    {
      id: 2,
      icon: "fas fa-palette",
      title: "商家个性化耗材方案设计与配置",
      target: "方案",
      description: "为商家量身定制个性化的耗材配置方案"
    },
    {
      id: 3,
      icon: "fas fa-play-circle",
      title: "耗材方案执行",
      target: "运营",
      description: "精准执行耗材方案，确保操作规范和质量"
    },
    {
      id: 4,
      icon: "fas fa-exchange-alt",
      title: "耗材方案回传及计费规则",
      target: "财务",
      description: "实时数据回传，透明化计费管理"
    },
    {
      id: 5,
      icon: "fas fa-chart-line",
      title: "耗材方案差异与数据看板",
      target: "分析",
      description: "数据可视化分析，持续优化方案效果"
    }
  ];

  const handleNodeClick = (nodeId) => {
    if (nodeId === 1) {
      setModalOpen(true);
    } else if (nodeId === 2) {
      setPersonalizedModalOpen(true);
    } else if (nodeId === 5) { // 新增第五个节点的点击处理
      setDataAnalysisModalOpen(true);
    }
  };

  // 处理去配置按钮点击事件
  const handleConfigClick = () => {
    window.open('http://scm.jdl.com/pages-cc/link/hcfazjcsj', '_blank');
  };

  // 处理通用方案配置按钮点击事件 - 修改为跳转到同一个链接
  const handleGeneralConfigClick = () => {
    window.open('http://scm.jdl.com/pages-cc/link/hcfazjcsj', '_blank');
  };

  // 处理基础数据配置按钮点击事件
  const handleBaseDataConfigClick = () => {
    window.open('http://scm.jdl.com/pages-cc/link/hcfajcsj', '_blank');
  };

  // 处理订单结构类配置按钮点击事件
  const handleOrderStructureConfigClick = () => {
    window.open('http://scm.jdl.com/pages-cc/link/hcfazjcsj', '_blank');
  };

  // 处理定制类配置按钮点击事件
  const handleCustomConfigClick = () => {
    window.open('http://scm.jdl.com/pages-cc/link/hcfazjcsj', '_blank');
  };

  // 处理数据看板查看按钮点击事件
  const handleDataViewClick = () => {
    window.open('https://jdp.jd.com/bi/#/?code=14A77626C90CB945039A99CD60650DE9269E962AA863043452AE4AD487AA16BC', '_blank');
  };

  const gridBackgroundStyle = {
    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M20 20c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10zm10 0c0-5.5-4.5-10-10-10s-10 4.5-10 10 4.5 10 10 10 10-4.5 10-10z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
  };

  return (
    <div className="min-h-[1024px] bg-white">
      {/* 动态背景样式 - 移除色彩变化动画 */}
      <style jsx>{`
        @keyframes float1 {
          0%, 100% { 
            transform: translate(0, 0) scale(1);
            opacity: 0.08;
          }
          50% { 
            transform: translate(20px, -15px) scale(1.1);
            opacity: 0.12;
          }
        }
        
        @keyframes float2 {
          0%, 100% { 
            transform: translate(0, 0) scale(1);
            opacity: 0.06;
          }
          50% { 
            transform: translate(-15px, 10px) scale(0.9);
            opacity: 0.1;
          }
        }
        
        @keyframes float3 {
          0%, 100% { 
            transform: translate(0, 0);
            opacity: 0.15;
          }
          50% { 
            transform: translate(10px, -8px);
            opacity: 0.25;
          }
        }
        
        @keyframes rotate {
          0% { 
            transform: rotate(45deg);
            opacity: 0.1;
          }
          50% { 
            transform: rotate(90deg);
            opacity: 0.15;
          }
          100% { 
            transform: rotate(135deg);
            opacity: 0.1;
          }
        }
        
        @keyframes rotateReverse {
          0% { 
            transform: rotate(12deg);
            opacity: 0.08;
          }
          50% { 
            transform: rotate(-12deg);
            opacity: 0.12;
          }
          100% { 
            transform: rotate(12deg);
            opacity: 0.08;
          }
        }
        
        @keyframes pulse {
          0%, 100% { 
            opacity: 0.2;
            transform: scale(1);
          }
          50% { 
            opacity: 0.4;
            transform: scale(1.1);
          }
        }
        
        @keyframes pulse2 {
          0%, 100% { 
            opacity: 0.25;
            transform: scale(1);
          }
          50% { 
            opacity: 0.35;
            transform: scale(0.9);
          }
        }
        
        @keyframes pulse3 {
          0%, 100% { 
            opacity: 0.3;
            transform: scale(1);
          }
          50% { 
            opacity: 0.5;
            transform: scale(1.2);
          }
        }
        
        .float-1 {
          animation: float1 6s ease-in-out infinite;
        }
        
        .float-2 {
          animation: float2 8s ease-in-out infinite;
        }
        
        .float-3 {
          animation: float3 4s ease-in-out infinite;
        }
        
        .rotate-anim {
          animation: rotate 10s linear infinite;
        }
        
        .rotate-reverse {
          animation: rotateReverse 12s ease-in-out infinite;
        }
        
        .pulse-1 {
          animation: pulse 3s ease-in-out infinite;
        }
        
        .pulse-2 {
          animation: pulse2 4s ease-in-out infinite;
        }
        
        .pulse-3 {
          animation: pulse3 5s ease-in-out infinite;
        }
      `}</style>
      
      {/* 头部区域 - 移除动态背景色变化，使用静态渐变 */}
      <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 overflow-hidden">
        {/* 优化的动态背景装饰元素 */}
        <div className="absolute inset-0">
          {/* 主要装饰圆形 - 添加浮动动画 */}
          <div className="absolute top-[40px] right-[120px] w-[300px] h-[300px] bg-gradient-to-br from-cyan-400 to-blue-400 rounded-full blur-3xl float-1"></div>
          <div className="absolute bottom-[20px] left-[60px] w-[250px] h-[250px] bg-gradient-to-br from-indigo-400 to-purple-400 rounded-full blur-2xl float-2"></div>
          <div className="absolute top-[80px] left-[300px] w-[120px] h-[120px] bg-gradient-to-r from-cyan-300 to-blue-300 rounded-full float-3"></div>
          
          {/* 几何装饰元素 - 添加旋转动画 */}
          <div className="absolute top-[120px] right-[200px] w-[60px] h-[60px] border-2 border-white rounded-[12px] rotate-anim"></div>
          <div className="absolute bottom-[80px] right-[80px] w-[40px] h-[40px] border-2 border-cyan-300 rounded-full pulse-1"></div>
          <div className="absolute top-[60px] right-[40px] w-[80px] h-[80px] border border-white rounded-[16px] rotate-reverse"></div>
          
          {/* 点状装饰 - 添加脉冲动画 */}
          <div className="absolute top-[140px] left-[150px] w-[8px] h-[8px] bg-cyan-300 rounded-full pulse-2"></div>
          <div className="absolute bottom-[120px] left-[200px] w-[6px] h-[6px] bg-white rounded-full pulse-1"></div>
          <div className="absolute top-[80px] right-[300px] w-[10px] h-[10px] bg-blue-300 rounded-full pulse-3"></div>
          
          {/* 新增动态装饰元素 */}
          <div className="absolute top-[200px] left-[100px] w-[100px] h-[100px] bg-gradient-to-br from-purple-400 to-pink-400 rounded-full blur-2xl float-3"></div>
          <div className="absolute bottom-[150px] right-[150px] w-[80px] h-[80px] bg-gradient-to-r from-green-300 to-blue-300 rounded-full blur-xl float-1"></div>
        </div>
        
        {/* 优化的网格背景 */}
        <div className="absolute inset-0" style={gridBackgroundStyle}></div>
        
        <div className="relative max-w-[1200px] mx-auto px-[20px] py-[50px]">
          {/* 主标题区域 */}
          <div className="text-center">
            {/* 保温箱图标装饰 - 添加悬浮动画 */}
            <div className="flex items-center justify-center mb-[20px]">
              <div className="w-[50px] h-[50px] bg-gradient-to-br from-cyan-400 to-blue-500 rounded-[14px] flex items-center justify-center shadow-xl relative float-3">
                <div className="absolute inset-0 bg-gradient-to-br from-white to-transparent opacity-20 rounded-[14px]"></div>
                <i className="fas fa-box text-white text-[20px] w-[24px] h-[24px] flex items-center justify-center relative z-10"></i>
              </div>
            </div>
            
            {/* 主标题 */}
            <h1 className="text-[40px] font-bold text-white mb-[12px] leading-[48px]">
              智能耗材推荐系统
            </h1>
            
            {/* 副标题 - 修改文案 */}
            <p className="text-[18px] text-blue-100 mb-[24px] font-light">
              算法驱动的冷链仓配智能耗材解决方案
            </p>
            
            {/* 特色标签 */}
            <div className="flex items-center justify-center space-x-[16px] mb-[30px]">
              <div className="flex items-center px-[14px] py-[6px] bg-white bg-opacity-20 rounded-[18px] backdrop-blur-sm border border-white border-opacity-20">
                <i className="fas fa-check-circle text-green-300 text-[12px] mr-[6px] w-[14px] h-[14px] flex items-center justify-center"></i>
                <span className="text-white text-[13px] font-medium">智能推荐</span>
              </div>
              <div className="flex items-center px-[14px] py-[6px] bg-white bg-opacity-20 rounded-[18px] backdrop-blur-sm border border-white border-opacity-20">
                <i className="fas fa-check-circle text-green-300 text-[12px] mr-[6px] w-[14px] h-[14px] flex items-center justify-center"></i>
                <span className="text-white text-[13px] font-medium">精准计费</span>
              </div>
              <div className="flex items-center px-[14px] py-[6px] bg-white bg-opacity-20 rounded-[18px] backdrop-blur-sm border border-white border-opacity-20">
                <i className="fas fa-check-circle text-green-300 text-[12px] mr-[6px] w-[14px] h-[14px] flex items-center justify-center"></i>
                <span className="text-white text-[13px] font-medium">数据可视</span>
              </div>
            </div>
            
            {/* 核心数据展示 */}
            <div className="flex items-center justify-center space-x-[40px]">
              <div className="text-center">
                <div className="text-[28px] font-bold text-white mb-[4px]">95%</div>
                <div className="text-[13px] text-blue-200">推荐准确率</div>
              </div>
              <div className="w-[1px] h-[36px] bg-white bg-opacity-30"></div>
              <div className="text-center">
                <div className="text-[28px] font-bold text-white mb-[4px]">30%</div>
                <div className="text-[13px] text-blue-200">成本节约</div>
              </div>
              <div className="w-[1px] h-[36px] bg-white bg-opacity-30"></div>
              <div className="text-center">
                <div className="text-[28px] font-bold text-white mb-[4px]">24/7</div>
                <div className="text-[13px] text-blue-200">全天候服务</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 工作流程图区域 - 修复悬浮遮挡问题 */}
      <div className="py-[40px] bg-gray-50 relative overflow-visible">
        {/* 添加顶部装饰线 */}
        <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
        
        <div className="max-w-[1200px] mx-auto px-[20px]">
          {/* 流程图 - 确保悬浮元素不被遮挡 */}
          <div className="flex items-start justify-center overflow-visible">
            <div className="flex items-center min-w-max overflow-visible">
              {processData.map((process, index) => (
                <ProcessNode
                  key={process.id}
                  icon={process.icon}
                  title={process.title}
                  target={process.target}
                  description={process.description}
                  isLast={index === processData.length - 1}
                  onClick={() => handleNodeClick(process.id)}
                />
              ))}
            </div>
          </div>
        </div>
        
        {/* 添加底部装饰线 */}
        <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-blue-200 to-transparent"></div>
      </div>

      {/* 底部信息 - 京东冷链 Logo */}
      <div className="bg-gray-800 py-[40px]">
        <div className="max-w-[1200px] mx-auto px-[20px] text-center">
          {/* 京东冷链 Logo - 仿照京东物流风格 */}
          <div className="flex flex-col items-center">
            {/* 主 Logo 区域 */}
            <div className="flex items-center mb-[16px]">
              {/* JDL 英文部分 */}
              <div className="text-[#E3393C] font-black text-[48px] mr-[16px] leading-none tracking-tight">
                JDL
              </div>
              {/* 京东冷链中文部分 */}
              <div className="text-[#E3393C] font-bold text-[32px] leading-none">
                京东冷链
              </div>
            </div>
            
            {/* 分割线 */}
            <div className="flex items-center mb-[12px]">
              <div className="w-[80px] h-[2px] bg-[#E3393C]"></div>
              <div className="mx-[20px] text-[#E3393C] font-medium text-[16px] tracking-wider">
                智能·保鲜
              </div>
              <div className="w-[80px] h-[2px] bg-[#E3393C]"></div>
            </div>
          </div>
          
          {/* 描述文字 */}
          <p className="text-gray-400 text-[14px] mt-[8px]">
            智能耗材推荐系统 - 提升冷链仓配竞争力的核心解决方案
          </p>
        </div>
      </div>

      {/* 京东标准方案详情弹窗 */}
      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        title="京东标准耗材推荐能力"
      >
        <div className="space-y-[20px]">
          {/* 方案概述 */}
          <div className="bg-blue-50 rounded-[16px] p-[20px] border border-blue-100">
            <div className="flex items-center mb-[12px]">
              <div className="w-[32px] h-[32px] bg-gradient-to-br from-blue-500 to-blue-600 rounded-[8px] flex items-center justify-center mr-[10px]">
                <i className="fas fa-info-circle text-white text-[14px] w-[16px] h-[16px] flex items-center justify-center"></i>
              </div>
              <h4 className="text-[16px] font-semibold text-blue-800">方案分类</h4>
            </div>
            <p className="text-[14px] text-blue-700 leading-[22px]">
              京东标准方案分为<span className="font-semibold text-blue-800">京东通用方案</span>和<span className="font-semibold text-blue-800">京东行业方案</span>两大类别，为不同业务场景提供精准的耗材推荐服务。
            </p>
          </div>

          {/* 京东通用方案 */}
          <div className="bg-white rounded-[16px] p-[20px] border border-gray-200 shadow-sm">
            <div className="flex items-center mb-[16px]">
              <div className="w-[36px] h-[36px] bg-gradient-to-br from-green-500 to-green-600 rounded-[10px] flex items-center justify-center mr-[12px]">
                <i className="fas fa-globe text-white text-[16px] w-[18px] h-[18px] flex items-center justify-center"></i>
              </div>
              <div>
                <h4 className="text-[16px] font-semibold text-gray-800 mb-[2px]">京东通用方案</h4>
                <span className="text-[12px] text-green-600 bg-green-100 px-[8px] py-[2px] rounded-[6px]">通用兜底方案</span>
              </div>
            </div>
            
            <div className="space-y-[12px]">
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-green-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">数据驱动：</span>京东基于历史大数据分析，通过海量订单和配送数据积累，形成智能化推荐算法
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-green-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">实验验证：</span>经过实验室中不同条件下多轮实验验证，确保方案的科学性和可靠性
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-green-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">智能匹配：</span>无需绑定即可使用，系统自动匹配最适合的通用耗材方案
                </p>
              </div>
            </div>

            {/* 添加去配置按钮 - 修改链接和话术 */}
            <div className="mt-[20px] pt-[16px] border-t border-green-100">
              <button
                onClick={handleGeneralConfigClick}
                className="w-full flex items-center justify-center px-[20px] py-[12px] bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-[12px] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group"
              >
                <i className="fas fa-cogs text-white text-[14px] mr-[8px] w-[16px] h-[16px] flex items-center justify-center group-hover:animate-spin"></i>
                <span className="font-medium text-[14px]">配置智能算法</span>
                <i className="fas fa-external-link-alt text-white text-[12px] ml-[8px] w-[14px] h-[14px] flex items-center justify-center"></i>
              </button>
              <p className="text-[11px] text-gray-500 text-center mt-[6px]">
                如需智能算法计算，点击进入页面为您的商家配置智能算法
              </p>
            </div>
          </div>

          {/* 京东行业方案 */}
          <div className="bg-white rounded-[16px] p-[20px] border border-gray-200 shadow-sm">
            <div className="flex items-center mb-[16px]">
              <div className="w-[36px] h-[36px] bg-gradient-to-br from-purple-500 to-purple-600 rounded-[10px] flex items-center justify-center mr-[12px]">
                <i className="fas fa-industry text-white text-[16px] w-[18px] h-[18px] flex items-center justify-center"></i>
              </div>
              <div>
                <h4 className="text-[16px] font-semibold text-gray-800 mb-[2px]">京东行业方案</h4>
                <span className="text-[12px] text-purple-600 bg-purple-100 px-[8px] py-[2px] rounded-[6px]">专业定制方案</span>
              </div>
            </div>
            
            <div className="space-y-[12px]">
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-purple-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">深度调研：</span>总部通过对低温奶、预制菜等重点行业进行深入调研分析
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-purple-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">专业定制：</span>针对不同行业特点和需求，制定专门的行业解决方案
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-purple-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">精准适配：</span>充分考虑行业特殊要求，提供更加精准和专业的耗材配置
                </p>
              </div>
            </div>

            {/* 行业示例 - 修改覆盖行业 */}
            <div className="mt-[16px] pt-[16px] border-t border-gray-100">
              <h5 className="text-[14px] font-medium text-gray-800 mb-[10px]">覆盖行业</h5>
              <div className="flex flex-wrap gap-[8px]">
                <div className="flex items-center px-[10px] py-[4px] bg-purple-50 rounded-[8px] border border-purple-100">
                  <i className="fas fa-snowflake text-purple-500 text-[10px] mr-[6px] w-[12px] h-[12px] flex items-center justify-center"></i>
                  <span className="text-[12px] text-purple-700">低温奶制品</span>
                </div>
                <div className="flex items-center px-[10px] py-[4px] bg-purple-50 rounded-[8px] border border-purple-100">
                  <i className="fas fa-utensils text-purple-500 text-[10px] mr-[6px] w-[12px] h-[12px] flex items-center justify-center"></i>
                  <span className="text-[12px] text-purple-700">预制菜品</span>
                </div>
                <div className="flex items-center px-[10px] py-[4px] bg-purple-50 rounded-[8px] border border-purple-100">
                  <i className="fas fa-leaf text-purple-500 text-[10px] mr-[6px] w-[12px] h-[12px] flex items-center justify-center"></i>
                  <span className="text-[12px] text-purple-700">冷冻榴莲</span>
                </div>
              </div>
            </div>

            {/* 添加去配置按钮 */}
            <div className="mt-[20px] pt-[16px] border-t border-purple-100">
              <button
                onClick={handleConfigClick}
                className="w-full flex items-center justify-center px-[20px] py-[12px] bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white rounded-[12px] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group"
              >
                <i className="fas fa-cogs text-white text-[14px] mr-[8px] w-[16px] h-[16px] flex items-center justify-center group-hover:animate-spin"></i>
                <span className="font-medium text-[14px]">去配置行业方案</span>
                <i className="fas fa-external-link-alt text-white text-[12px] ml-[8px] w-[14px] h-[14px] flex items-center justify-center"></i>
              </button>
              <p className="text-[11px] text-gray-500 text-center mt-[6px]">
                点击进入专业配置页面，定制您的行业耗材方案
              </p>
            </div>
          </div>

          {/* 核心优势 */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-[16px] p-[20px] border border-blue-100">
            <h4 className="text-[16px] font-semibold text-gray-800 mb-[16px] flex items-center">
              <i className="fas fa-star text-yellow-500 text-[14px] mr-[8px] w-[16px] h-[16px] flex items-center justify-center"></i>
              核心优势
            </h4>
            <div className="grid grid-cols-2 gap-[12px]">
              <div className="flex items-center">
                <div className="w-[24px] h-[24px] bg-blue-500 rounded-[6px] flex items-center justify-center mr-[8px]">
                  <i className="fas fa-check text-white text-[10px] w-[12px] h-[12px] flex items-center justify-center"></i>
                </div>
                <span className="text-[13px] text-gray-700">智能算法驱动</span>
              </div>
              <div className="flex items-center">
                <div className="w-[24px] h-[24px] bg-blue-500 rounded-[6px] flex items-center justify-center mr-[8px]">
                  <i className="fas fa-check text-white text-[10px] w-[12px] h-[12px] flex items-center justify-center"></i>
                </div>
                <span className="text-[13px] text-gray-700">行业深度定制</span>
              </div>
              <div className="flex items-center">
                <div className="w-[24px] h-[24px] bg-blue-500 rounded-[6px] flex items-center justify-center mr-[8px]">
                  <i className="fas fa-check text-white text-[10px] w-[12px] h-[12px] flex items-center justify-center"></i>
                </div>
                <span className="text-[13px] text-gray-700">实验数据支撑</span>
              </div>
              <div className="flex items-center">
                <div className="w-[24px] h-[24px] bg-blue-500 rounded-[6px] flex items-center justify-center mr-[8px]">
                  <i className="fas fa-check text-white text-[10px] w-[12px] h-[12px] flex items-center justify-center"></i>
                </div>
                <span className="text-[13px] text-gray-700">灵活配置应用</span>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {/* 商家个性化方案详情弹窗 */}
      <Modal 
        isOpen={personalizedModalOpen} 
        onClose={() => setPersonalizedModalOpen(false)}
        title="商家个性化耗材方案设计与配置"
      >
        <div className="space-y-[20px]">
          {/* 基础数据导入说明 */}
          <div className="bg-orange-50 rounded-[16px] p-[20px] border border-orange-100">
            <div className="flex items-center mb-[12px]">
              <div className="w-[32px] h-[32px] bg-gradient-to-br from-orange-500 to-orange-600 rounded-[8px] flex items-center justify-center mr-[10px]">
                <i className="fas fa-exclamation-triangle text-white text-[14px] w-[16px] h-[16px] flex items-center justify-center"></i>
              </div>
              <h4 className="text-[16px] font-semibold text-orange-800">前置条件</h4>
            </div>
            <p className="text-[14px] text-orange-700 leading-[22px] mb-[16px]">
              如果商家有自己的定制包装（如定制泡沫箱、定制保温袋等），需要先导入商家耗材的基础数据，以确保个性化方案的准确性。
            </p>
            
            {/* 导入基础数据按钮 */}
            <button
              onClick={handleBaseDataConfigClick}
              className="w-full flex items-center justify-center px-[20px] py-[12px] bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-[12px] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group"
            >
              <i className="fas fa-database text-white text-[14px] mr-[8px] w-[16px] h-[16px] flex items-center justify-center"></i>
              <span className="font-medium text-[14px]">去配置基础数据</span>
              <i className="fas fa-external-link-alt text-white text-[12px] ml-[8px] w-[14px] h-[14px] flex items-center justify-center"></i>
            </button>
            <p className="text-[11px] text-orange-600 text-center mt-[6px]">
              导入定制包装的基础数据信息
            </p>
          </div>

          {/* 配置方法说明 */}
          <div className="bg-blue-50 rounded-[16px] p-[20px] border border-blue-100">
            <div className="flex items-center mb-[12px]">
              <div className="w-[32px] h-[32px] bg-gradient-to-br from-blue-500 to-blue-600 rounded-[8px] flex items-center justify-center mr-[10px]">
                <i className="fas fa-info-circle text-white text-[14px] w-[16px] h-[16px] flex items-center justify-center"></i>
              </div>
              <h4 className="text-[16px] font-semibold text-blue-800">配置方法</h4>
            </div>
            <p className="text-[14px] text-blue-700 leading-[22px]">
              商家个性化方案的配置方法分为<span className="font-semibold text-blue-800">订单结构类配置</span>和<span className="font-semibold text-blue-800">定制类配置</span>两种方式。
            </p>
          </div>

          {/* 订单结构类配置 */}
          <div className="bg-white rounded-[16px] p-[20px] border border-gray-200 shadow-sm">
            <div className="flex items-center mb-[16px]">
              <div className="w-[36px] h-[36px] bg-gradient-to-br from-green-500 to-green-600 rounded-[10px] flex items-center justify-center mr-[12px]">
                <i className="fas fa-list-alt text-white text-[16px] w-[18px] h-[18px] flex items-center justify-center"></i>
              </div>
              <div>
                <h4 className="text-[16px] font-semibold text-gray-800 mb-[2px]">订单结构类配置</h4>
                <span className="text-[12px] text-green-600 bg-green-100 px-[8px] py-[2px] rounded-[6px]">简单易用</span>
              </div>
            </div>
            
            <div className="space-y-[12px]">
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-green-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">配置原理：</span>根据商品编码和数量进行配置所需耗材方案
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-green-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">适用场景：</span>主要面向直播电商类客户或 SKU 种类少的客户
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-green-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">商家特点：</span>商品结构固定，配置相对简单
                </p>
              </div>
            </div>

            {/* 适用特征 */}
            <div className="mt-[16px] pt-[16px] border-t border-gray-100">
              <h5 className="text-[14px] font-medium text-gray-800 mb-[10px]">适用特征</h5>
              <div className="flex flex-wrap gap-[8px]">
                <div className="flex items-center px-[10px] py-[4px] bg-green-50 rounded-[8px] border border-green-100">
                  <i className="fas fa-video text-green-500 text-[10px] mr-[6px] w-[12px] h-[12px] flex items-center justify-center"></i>
                  <span className="text-[12px] text-green-700">直播电商</span>
                </div>
                <div className="flex items-center px-[10px] py-[4px] bg-green-50 rounded-[8px] border border-green-100">
                  <i className="fas fa-box text-green-500 text-[10px] mr-[6px] w-[12px] h-[12px] flex items-center justify-center"></i>
                  <span className="text-[12px] text-green-700">SKU 种类少</span>
                </div>
                <div className="flex items-center px-[10px] py-[4px] bg-green-50 rounded-[8px] border border-green-100">
                  <i className="fas fa-sitemap text-green-500 text-[10px] mr-[6px] w-[12px] h-[12px] flex items-center justify-center"></i>
                  <span className="text-[12px] text-green-700">结构固定</span>
                </div>
              </div>
            </div>

            {/* 去配置按钮 */}
            <div className="mt-[20px] pt-[16px] border-t border-green-100">
              <button
                onClick={handleOrderStructureConfigClick}
                className="w-full flex items-center justify-center px-[20px] py-[12px] bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-[12px] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group"
              >
                <i className="fas fa-cogs text-white text-[14px] mr-[8px] w-[16px] h-[16px] flex items-center justify-center group-hover:animate-spin"></i>
                <span className="font-medium text-[14px]">去配置</span>
                <i className="fas fa-external-link-alt text-white text-[12px] ml-[8px] w-[14px] h-[14px] flex items-center justify-center"></i>
              </button>
              <p className="text-[11px] text-gray-500 text-center mt-[6px]">
                适合商品结构固定的商家快速配置
              </p>
            </div>
          </div>

          {/* 定制类配置 */}
          <div className="bg-white rounded-[16px] p-[20px] border border-gray-200 shadow-sm">
            <div className="flex items-center mb-[16px]">
              <div className="w-[36px] h-[36px] bg-gradient-to-br from-purple-500 to-purple-600 rounded-[10px] flex items-center justify-center mr-[12px]">
                <i className="fas fa-tools text-white text-[16px] w-[18px] h-[18px] flex items-center justify-center"></i>
              </div>
              <div>
                <h4 className="text-[16px] font-semibold text-gray-800 mb-[2px]">定制类配置</h4>
                <span className="text-[12px] text-purple-600 bg-purple-100 px-[8px] py-[2px] rounded-[6px]">专业定制</span>
              </div>
            </div>
            
            <div className="space-y-[12px]">
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-purple-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">专业要求：</span>需要方案实施具备一定的冷链行业知识
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-purple-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">配置维度：</span>根据不同的始发省市、目的省市、温层、不同时效、温区、不同配送产品
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-purple-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">服务内容：</span>为商家设计定制化的耗材方案
                </p>
              </div>
            </div>

            {/* 配置要素 */}
            <div className="mt-[16px] pt-[16px] border-t border-gray-100">
              <h5 className="text-[14px] font-medium text-gray-800 mb-[10px]">配置要素</h5>
              <div className="grid grid-cols-2 gap-[8px]">
                <div className="flex items-center px-[10px] py-[4px] bg-purple-50 rounded-[8px] border border-purple-100">
                  <i className="fas fa-map-marker-alt text-purple-500 text-[10px] mr-[6px] w-[12px] h-[12px] flex items-center justify-center"></i>
                  <span className="text-[12px] text-purple-700">始发/目的省市</span>
                </div>
                <div className="flex items-center px-[10px] py-[4px] bg-purple-50 rounded-[8px] border border-purple-100">
                  <i className="fas fa-thermometer-half text-purple-500 text-[10px] mr-[6px] w-[12px] h-[12px] flex items-center justify-center"></i>
                  <span className="text-[12px] text-purple-700">温层/温区</span>
                </div>
                <div className="flex items-center px-[10px] py-[4px] bg-purple-50 rounded-[8px] border border-purple-100">
                  <i className="fas fa-clock text-purple-500 text-[10px] mr-[6px] w-[12px] h-[12px] flex items-center justify-center"></i>
                  <span className="text-[12px] text-purple-700">不同时效</span>
                </div>
                <div className="flex items-center px-[10px] py-[4px] bg-purple-50 rounded-[8px] border border-purple-100">
                  <i className="fas fa-truck text-purple-500 text-[10px] mr-[6px] w-[12px] h-[12px] flex items-center justify-center"></i>
                  <span className="text-[12px] text-purple-700">配送产品</span>
                </div>
              </div>
            </div>

            {/* 去配置按钮 */}
            <div className="mt-[20px] pt-[16px] border-t border-purple-100">
              <button
                onClick={handleCustomConfigClick}
                className="w-full flex items-center justify-center px-[20px] py-[12px] bg-gradient-to-r from-purple-500 to-purple-600 hover:from-purple-600 hover:to-purple-700 text-white rounded-[12px] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group"
              >
                <i className="fas fa-cogs text-white text-[14px] mr-[8px] w-[16px] h-[16px] flex items-center justify-center group-hover:animate-spin"></i>
                <span className="font-medium text-[14px]">去配置</span>
                <i className="fas fa-external-link-alt text-white text-[12px] ml-[8px] w-[14px] h-[14px] flex items-center justify-center"></i>
              </button>
              <p className="text-[11px] text-gray-500 text-center mt-[6px]">
                专业定制化配置，需要冷链行业知识
              </p>
            </div>
          </div>

          {/* 配置建议 */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-[16px] p-[20px] border border-blue-100">
            <h4 className="text-[16px] font-semibold text-gray-800 mb-[16px] flex items-center">
              <i className="fas fa-lightbulb text-yellow-500 text-[14px] mr-[8px] w-[16px] h-[16px] flex items-center justify-center"></i>
              配置建议
            </h4>
            <div className="grid grid-cols-1 gap-[12px]">
              <div className="flex items-start">
                <div className="w-[24px] h-[24px] bg-blue-500 rounded-[6px] flex items-center justify-center mr-[8px] mt-[2px] flex-shrink-0">
                  <i className="fas fa-check text-white text-[10px] w-[12px] h-[12px] flex items-center justify-center"></i>
                </div>
                <span className="text-[13px] text-gray-700 leading-[20px]">商品种类少且结构固定的商家，建议选择订单结构类配置</span>
              </div>
              <div className="flex items-start">
                <div className="w-[24px] h-[24px] bg-blue-500 rounded-[6px] flex items-center justify-center mr-[8px] mt-[2px] flex-shrink-0">
                  <i className="fas fa-check text-white text-[10px] w-[12px] h-[12px] flex items-center justify-center"></i>
                </div>
                <span className="text-[13px] text-gray-700 leading-[20px]">需要精细化管理和多维度配置的商家，建议选择定制类配置</span>
              </div>
            </div>
          </div>
        </div>
      </Modal>

      {/* 耗材方案差异与数据看板弹窗 */}
      <Modal 
        isOpen={dataAnalysisModalOpen} 
        onClose={() => setDataAnalysisModalOpen(false)}
        title="耗材方案差异与数据看板"
      >
        <div className="space-y-[20px]">
          {/* 数据看板快速访问 - 移动到最上方 */}
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-[16px] p-[20px] border border-indigo-200">
            <div className="flex items-center mb-[12px]">
              <div className="w-[32px] h-[32px] bg-white bg-opacity-20 rounded-[8px] flex items-center justify-center mr-[10px]">
                <i className="fas fa-chart-bar text-white text-[14px] w-[16px] h-[16px] flex items-center justify-center"></i>
              </div>
              <h4 className="text-[16px] font-semibold text-white">数据看板</h4>
            </div>
            <p className="text-[14px] text-white text-opacity-90 leading-[22px] mb-[16px]">
              立即查看详细的差异分析报告，包含推荐方案与实际执行的对比数据、趋势分析和优化建议。
            </p>
            
            {/* 查看数据看板按钮 */}
            <button
              onClick={handleDataViewClick}
              className="w-full flex items-center justify-center px-[20px] py-[12px] bg-white hover:bg-gray-50 text-indigo-600 rounded-[12px] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 group font-semibold"
            >
              <i className="fas fa-chart-bar text-indigo-600 text-[14px] mr-[8px] w-[16px] h-[16px] flex items-center justify-center"></i>
              <span className="font-medium text-[14px]">立即查看数据看板</span>
              <i className="fas fa-external-link-alt text-indigo-600 text-[12px] ml-[8px] w-[14px] h-[14px] flex items-center justify-center"></i>
            </button>
            <p className="text-[11px] text-white text-opacity-70 text-center mt-[6px]">
              点击进入数据看板，查看实时数据分析
            </p>
          </div>

          {/* 功能概述 */}
          <div className="bg-indigo-50 rounded-[16px] p-[20px] border border-indigo-100">
            <div className="flex items-center mb-[12px]">
              <div className="w-[32px] h-[32px] bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-[8px] flex items-center justify-center mr-[10px]">
                <i className="fas fa-info-circle text-white text-[14px] w-[16px] h-[16px] flex items-center justify-center"></i>
              </div>
              <h4 className="text-[16px] font-semibold text-indigo-800">数据分析功能</h4>
            </div>
            <p className="text-[14px] text-indigo-700 leading-[22px]">
              通过数据分析功能，您可以深入了解<span className="font-semibold text-indigo-800">下单推荐的耗材方案</span>与<span className="font-semibold text-indigo-800">仓库实际扫描耗材方案</span>之间的差异，为方案优化提供数据支撑。
            </p>
          </div>

          {/* 推荐方案数据 */}
          <div className="bg-white rounded-[16px] p-[20px] border border-gray-200 shadow-sm">
            <div className="flex items-center mb-[16px]">
              <div className="w-[36px] h-[36px] bg-gradient-to-br from-blue-500 to-blue-600 rounded-[10px] flex items-center justify-center mr-[12px]">
                <i className="fas fa-brain text-white text-[16px] w-[18px] h-[18px] flex items-center justify-center"></i>
              </div>
              <div>
                <h4 className="text-[16px] font-semibold text-gray-800 mb-[2px]">下单推荐耗材方案</h4>
                <span className="text-[12px] text-blue-600 bg-blue-100 px-[8px] py-[2px] rounded-[6px]">智能推荐</span>
              </div>
            </div>
            
            <div className="space-y-[12px]">
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-blue-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">算法推荐：</span>基于订单信息、商品特性、配送距离等因素智能推荐的耗材方案
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-blue-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">理论最优：</span>在理想状态下计算出的最经济、最有效的耗材配置方案
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-blue-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">数据记录：</span>系统完整记录每次推荐的方案详情和推荐依据
                </p>
              </div>
            </div>
          </div>

          {/* 实际扫描数据 */}
          <div className="bg-white rounded-[16px] p-[20px] border border-gray-200 shadow-sm">
            <div className="flex items-center mb-[16px]">
              <div className="w-[36px] h-[36px] bg-gradient-to-br from-green-500 to-green-600 rounded-[10px] flex items-center justify-center mr-[12px]">
                <i className="fas fa-barcode text-white text-[16px] w-[18px] h-[18px] flex items-center justify-center"></i>
              </div>
              <div>
                <h4 className="text-[16px] font-semibold text-gray-800 mb-[2px]">仓库实际扫描方案</h4>
                <span className="text-[12px] text-green-600 bg-green-100 px-[8px] py-[2px] rounded-[6px]">实际执行</span>
              </div>
            </div>
            
            <div className="space-y-[12px]">
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-green-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">实际操作：</span>仓库工作人员在实际打包过程中使用的耗材方案
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-green-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">扫描记录：</span>通过扫码系统实时记录每个包裹实际使用的耗材信息
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-green-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">真实反馈：</span>反映仓库现场的实际操作情况和耗材使用状态
                </p>
              </div>
            </div>
          </div>

          {/* 差异分析价值 */}
          <div className="bg-white rounded-[16px] p-[20px] border border-gray-200 shadow-sm">
            <div className="flex items-center mb-[16px]">
              <div className="w-[36px] h-[36px] bg-gradient-to-br from-orange-500 to-orange-600 rounded-[10px] flex items-center justify-center mr-[12px]">
                <i className="fas fa-balance-scale text-white text-[16px] w-[18px] h-[18px] flex items-center justify-center"></i>
              </div>
              <div>
                <h4 className="text-[16px] font-semibold text-gray-800 mb-[2px]">差异分析价值</h4>
                <span className="text-[12px] text-orange-600 bg-orange-100 px-[8px] py-[2px] rounded-[6px]">优化依据</span>
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-[12px]">
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-orange-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">算法优化：</span>发现推荐算法的不足，持续优化推荐准确性
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-orange-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">成本控制：</span>识别过度包装或包装不足的情况，优化成本结构
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-orange-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">流程改进：</span>发现操作流程中的问题，提升仓库作业效率
                </p>
              </div>
              
              <div className="flex items-start">
                <div className="w-[6px] h-[6px] bg-orange-500 rounded-full mt-[8px] mr-[10px] flex-shrink-0"></div>
                <p className="text-[14px] text-gray-700 leading-[22px]">
                  <span className="font-medium text-gray-800">质量提升：</span>确保包装质量符合标准，减少运输过程中的损坏
                </p>
              </div>
            </div>
          </div>

          {/* 数据看板功能 */}
          <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-[16px] p-[20px] border border-purple-100">
            <h4 className="text-[16px] font-semibold text-gray-800 mb-[16px] flex items-center">
              <i className="fas fa-dashboard text-purple-500 text-[14px] mr-[8px] w-[16px] h-[16px] flex items-center justify-center"></i>
              数据看板功能
            </h4>
            <div className="grid grid-cols-2 gap-[12px]">
              <div className="flex items-center">
                <div className="w-[24px] h-[24px] bg-purple-500 rounded-[6px] flex items-center justify-center mr-[8px]">
                  <i className="fas fa-chart-pie text-white text-[10px] w-[12px] h-[12px] flex items-center justify-center"></i>
                </div>
                <span className="text-[13px] text-gray-700">差异统计分析</span>
              </div>
              <div className="flex items-center">
                <div className="w-[24px] h-[24px] bg-purple-500 rounded-[6px] flex items-center justify-center mr-[8px]">
                  <i className="fas fa-chart-line text-white text-[10px] w-[12px] h-[12px] flex items-center justify-center"></i>
                </div>
                <span className="text-[13px] text-gray-700">趋势变化监控</span>
              </div>
              <div className="flex items-center">
                <div className="w-[24px] h-[24px] bg-purple-500 rounded-[6px] flex items-center justify-center mr-[8px]">
                  <i className="fas fa-filter text-white text-[10px] w-[12px] h-[12px] flex items-center justify-center"></i>
                </div>
                <span className="text-[13px] text-gray-700">多维度筛选</span>
              </div>
              <div className="flex items-center">
                <div className="w-[24px] h-[24px] bg-purple-500 rounded-[6px] flex items-center justify-center mr-[8px]">
                  <i className="fas fa-download text-white text-[10px] w-[12px] h-[12px] flex items-center justify-center"></i>
                </div>
                <span className="text-[13px] text-gray-700">数据导出功能</span>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default App;