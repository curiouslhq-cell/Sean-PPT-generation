# PPT 智能生成器 - 部署指南

这是一个 AI 驱动的 PPT 生成工具，支持多种大语言模型。

## 一键部署到 Vercel

### 方式一：通过 GitHub（推荐）

1. **Fork 或上传到 GitHub**
   - 在 GitHub 创建新仓库
   - 上传这个文件夹中的所有文件

2. **连接 Vercel**
   - 访问 [vercel.com](https://vercel.com)
   - 使用 GitHub 账号登录
   - 点击 "New Project"
   - 选择你刚创建的仓库
   - 点击 "Deploy"

3. **完成！**
   - 等待约 1 分钟部署完成
   - Vercel 会给你一个免费域名，如：`your-project.vercel.app`

### 方式二：通过 Vercel CLI

```bash
# 安装 Vercel CLI
npm install -g vercel

# 在项目目录运行
cd ppt-generator-vercel
vercel

# 按提示操作即可
```

## 项目结构

```
ppt-generator-vercel/
├── index.html        # 前端页面
├── api/
│   └── chat.js       # API 代理（解决 CORS 问题）
├── vercel.json       # Vercel 配置
└── README.md         # 本文件
```

## 支持的 AI 模型

| 模型 | 说明 | 获取 API Key |
|------|------|--------------|
| OpenAI | GPT-4o | [platform.openai.com](https://platform.openai.com) |
| DeepSeek | 国内可用，性价比高 | [platform.deepseek.com](https://platform.deepseek.com) |
| 通义千问 | 阿里云出品 | [dashscope.console.aliyun.com](https://dashscope.console.aliyun.com) |
| Moonshot | Kimi 出品 | [platform.moonshot.cn](https://platform.moonshot.cn) |

## 常见问题

### Q: API Key 安全吗？
A: API Key 只在你的浏览器和 Vercel 服务器之间传输，不会被保存。但建议使用低额度的 Key。

### Q: 为什么需要部署到 Vercel？
A: 浏览器的安全策略（CORS）阻止直接调用外部 API。Vercel 的 API 代理可以绑过这个限制。

### Q: 可以部署到其他平台吗？
A: 可以。支持任何能运行 Node.js Serverless Function 的平台，如 Netlify、Railway 等。

### Q: 如何自定义域名？
A: 在 Vercel 项目设置中添加自定义域名即可。

## 本地开发

```bash
# 安装 Vercel CLI
npm install -g vercel

# 本地运行
vercel dev

# 访问 http://localhost:3000
```

## 许可证

MIT License
