import React from 'react';

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[10000] flex items-center justify-center">
      {/* 背景遮罩 */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
        onClick={onClose}
      ></div>
      
      {/* 弹窗内容 */}
      <div className="relative bg-white rounded-[20px] shadow-2xl max-w-[600px] w-full mx-[20px] max-h-[80vh] overflow-hidden animate-modal-enter">
        <style jsx>{`
          @keyframes modal-enter {
            0% {
              opacity: 0;
              transform: scale(0.9) translateY(20px);
            }
            100% {
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }
          
          .animate-modal-enter {
            animation: modal-enter 0.3s ease-out;
          }
        `}</style>
        
        {/* 弹窗头部 */}
        <div className="flex items-center justify-between p-[24px] border-b border-gray-100">
          <div className="flex items-center">
            <div className="w-[40px] h-[40px] bg-gradient-to-br from-blue-500 to-blue-600 rounded-[12px] flex items-center justify-center mr-[12px]">
              <i className="fas fa-cogs text-white text-[16px] w-[20px] h-[20px] flex items-center justify-center"></i>
            </div>
            <h3 className="text-[20px] font-semibold text-gray-800">{title}</h3>
          </div>
          <button
            onClick={onClose}
            className="w-[32px] h-[32px] flex items-center justify-center rounded-[8px] hover:bg-gray-100 transition-colors duration-200"
          >
            <i className="fas fa-times text-gray-400 text-[14px] w-[16px] h-[16px] flex items-center justify-center"></i>
          </button>
        </div>
        
        {/* 弹窗内容区域 */}
        <div className="p-[24px] overflow-y-auto max-h-[calc(80vh-80px)]">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;