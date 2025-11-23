# QR Code Generator - 二维码生成器

一个现代化的二维码生成和美化工具，类似草料二维码，支持自定义样式、Logo 上传和多格式导出。

![Next.js](https://img.shields.io/badge/Next.js-16.0.3-black)
![React](https://img.shields.io/badge/React-19.2.0-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC)

## ✨ 功能特性

### 核心功能
- 🎨 **实时预览** - 修改配置立即看到效果
- 🖼️ **Logo 上传** - 支持在二维码中心添加品牌 Logo
- 🎨 **样式自定义** - 丰富的颜色和形状选项
- 📥 **多格式导出** - 支持 PNG、SVG、JPEG、WebP 格式
- 📱 **响应式设计** - 完美适配移动端、平板和桌面

### 配置选项
- **颜色设置**：点颜色、背景颜色（带颜色选择器）
- **形状设置**：6 种点形状、4 种眼睛外框、3 种眼睛内点
- **高级设置**：边距、Logo 大小、Logo 边距、二维码尺寸

## 🚀 快速开始

### 环境要求
- Node.js 18+ 
- pnpm 8+ (推荐) 或 npm/yarn

### 安装

```bash
# 克隆项目
git clone <your-repo-url>
cd qrcode-stitch

# 安装依赖
pnpm install
# 或
npm install
```

### 运行开发服务器

```bash
pnpm dev
# 或
npm run dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

### 构建生产版本

```bash
pnpm build
pnpm start
# 或
npm run build
npm start
```

## 📖 使用指南

### 1. 生成基础二维码

1. 在首页输入框中输入 URL（如：`https://example.com`）
2. 点击 **Generate** 按钮
3. 二维码将显示在右侧预览区

### 2. 美化二维码

1. 点击 **Beautify** 按钮打开美化弹框
2. 配置各项参数：
   - **Logo**：上传品牌 Logo（支持 PNG、JPG 等格式）
   - **颜色**：自定义点颜色和背景颜色
   - **形状**：选择点形状和眼睛形状
   - **高级**：调整边距、Logo 大小等
3. 右侧实时预览效果
4. 点击 **Apply Changes** 应用到主页

### 3. 下载二维码

1. 在美化弹框中选择下载格式（PNG/SVG/JPEG/WebP）
2. 点击 **Download** 按钮保存二维码

## 🎨 配置选项详解

### 基础配置

| 配置项 | 选项 | 说明 |
|-------|------|------|
| **Dot Color** | 颜色选择器 | 二维码点的颜色 |
| **Background Color** | 颜色选择器 | 背景颜色 |
| **Dot Shape** | 6 种形状 | Square, Rounded, Dots, Classy, Classy Rounded, Extra Rounded |
| **Eye Frame Shape** | 4 种形状 | Square, Rounded, Extra Rounded, Dot |
| **Eye Ball Shape** | 3 种形状 | Square, Rounded, Dot |

### 高级配置

| 配置项 | 选项 | 推荐 | 说明 |
|-------|------|------|------|
| **Margin** | None / Small / Medium / Large | Medium | 二维码边距 |
| **Image Size** | 15% / 25% / 35% | 25% | Logo 占二维码的比例 |
| **Image Margin** | 0px / 5px / 10px / 15px | 10px | Logo 周围留白 |
| **QR Code Size** | 200 / 300 / 500 / 1000 | 500 | 输出尺寸（像素） |
| **Download Format** | PNG / SVG / JPEG / WebP | PNG | 下载文件格式 |

## 🎯 使用场景推荐

### 移动端 App
```
QR Code Size: 300x300
Margin: Small
Image Size: Medium (25%)
Image Margin: Small (5px)
Format: PNG
```

### 网页展示（推荐）⭐
```
QR Code Size: 500x500
Margin: Medium
Image Size: Medium (25%)
Image Margin: Medium (10px)
Format: PNG or SVG
```

### 印刷品/海报
```
QR Code Size: 1000x1000
Margin: Large
Image Size: Large (35%)
Image Margin: Large (15px)
Format: PNG or SVG
```

### 简约风格
```
QR Code Size: 300x300
Margin: None
Image Size: Small (15%)
Image Margin: None (0px)
Format: SVG
```

## 🛠️ 技术栈

- **框架**: [Next.js 16](https://nextjs.org/) - React 框架
- **UI**: [React 19](https://react.dev/) - 用户界面
- **样式**: [Tailwind CSS 3](https://tailwindcss.com/) - 原子化 CSS
- **语言**: [TypeScript 5](https://www.typescriptlang.org/) - 类型安全
- **QR 库**: [qr-code-styling](https://github.com/kozakdenys/qr-code-styling) - 二维码生成
- **图标**: [Material Symbols](https://fonts.google.com/icons) - 图标库
- **字体**: [Inter](https://fonts.google.com/specimen/Inter) - 字体
- **包管理**: [pnpm](https://pnpm.io/) - 快速、节省空间的包管理器

## 📁 项目结构

```
qrcode-stitch/
├── src/
│   └── app/
│       ├── favicon.ico          # 网站图标
│       ├── globals.css          # 全局样式
│       ├── layout.tsx           # 根布局
│       └── page.tsx             # 主页（包含所有功能）
├── docs/                        # 设计参考文档
│   ├── home.html               # 首页设计
│   ├── dialog.html             # 弹框设计
│   └── qrcode-api.md           # API 文档
├── public/                      # 静态资源
├── tailwind.config.js          # Tailwind 配置
├── next.config.ts              # Next.js 配置
├── tsconfig.json               # TypeScript 配置
├── package.json                # 项目依赖
└── README.md                   # 项目文档
```

## 🔧 开发

### 可用脚本

```bash
# 开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 启动生产服务器
pnpm start

# 代码检查
pnpm lint

# 代码格式化
pnpm format
```

### 代码规范

项目使用 [Biome](https://biomejs.dev/) 进行代码检查和格式化：

```bash
# 检查代码
pnpm lint

# 自动格式化
pnpm format
```

## 🐛 故障排查

### 问题：服务器无法启动
```bash
# 清理端口占用
lsof -ti:3000 | xargs kill -9

# 清理缓存
rm -rf .next
pnpm dev
```

### 问题：二维码不显示
1. 检查浏览器控制台是否有错误
2. 确保输入了有效的 URL
3. 刷新页面重试

### 问题：预览不更新
1. 关闭弹框重新打开
2. 硬刷新浏览器（Cmd+Shift+R 或 Ctrl+Shift+R）
3. 检查浏览器控制台

### 问题：Logo 显示异常
1. 使用 PNG 格式透明背景图片
2. 图片大小不要超过 1MB
3. 调整 Image Size 和 Image Margin

## 📝 最佳实践

### Logo 设置
- 使用 PNG 格式透明背景
- Logo 大小建议 20%-35%
- 留出适当边距（5-15px）
- 确保 Logo 不会遮挡关键信息

### 颜色选择
- 保持足够的对比度（深色点 + 浅色背景）
- 避免使用过于接近的颜色
- 测试扫描成功率

### 尺寸建议
- 网页显示：300-500px
- 移动端：200-300px
- 印刷品：500-1000px
- 海报/展板：1000px+

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

[MIT License](LICENSE)

## 🔗 相关链接

- [Next.js 文档](https://nextjs.org/docs)
- [qr-code-styling 文档](https://github.com/kozakdenys/qr-code-styling)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [Material Symbols](https://fonts.google.com/icons)

## 📧 联系方式

如有问题或建议，欢迎通过以下方式联系：

- 提交 Issue
- 发送 Pull Request

---

**⭐ 如果这个项目对你有帮助，请给个 Star！**
