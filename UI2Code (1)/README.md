# 智能耗材推荐系统

## 项目说明

这是一个基于 React 的智能耗材推荐系统前端页面，展示了京东冷链的耗材推荐解决方案。

## 本地运行说明

### 1. 环境要求
- 现代浏览器（Chrome、Firefox、Safari、Edge等）
- 本地 Web 服务器（可选，推荐）

### 2. 依赖说明
页面使用了以下 CDN 资源，需要网络连接：
- React 18.3.1
- Tailwind CSS v3
- FontAwesome 图标库

### 3. 快速运行

#### 方法一：直接打开（简单）
1. 将所有文件下载到本地文件夹
2. 双击 `index.html` 文件在浏览器中打开

#### 方法二：本地服务器（推荐）
1. 将所有文件下载到本地文件夹
2. 使用以下任一方式启动本地服务器：

**使用 Python（如果已安装）：**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**使用 Node.js（如果已安装）：**
```bash
npx serve .
```

**使用 VS Code Live Server 插件：**
- 安装 Live Server 插件
- 右键 index.html 选择 "Open with Live Server"

3. 在浏览器中访问 `http://localhost:8000`

### 4. 文件结构
```
project/
├── index.html              # 主页面文件
├── index.jsx               # React 主组件
├── components/             # React 组件
│   ├── ProcessNode/
│   │   └── index.jsx
│   └── Modal/
│       └── index.jsx
├── styles/                 # 样式文件
│   ├── main.css
│   ├── animations.css
│   ├── process-node.css
│   └── modal.css
├── images/                 # 图片资源
│   ├── hero-background.jpg
│   ├── cold-chain-icon.png
│   └── process-decoration.png
└── README.md              # 说明文档
```

### 5. 功能特性
- 响应式设计，适配桌面和移动设备
- 动态背景动画效果
- 交互式流程节点
- 弹窗详情展示
- 外部链接跳转功能

### 6. 注意事项
- 页面中的外部链接需要相应的权限才能访问
- 建议使用现代浏览器以获得最佳体验
- 如遇到 CORS 问题，请使用本地服务器方式运行

### 7. 技术栈
- React 18.3.1
- Tailwind CSS v3
- FontAwesome 图标
- 原生 CSS 动画
- JSX 语法

## 联系信息
如有问题，请联系开发团队。