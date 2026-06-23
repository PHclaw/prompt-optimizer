# PromptOptimizer ⚡ — AI 提示词优化工具

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Stack](https://img.shields.io/badge/Stack-React%2BVite%2BTypeScript%2BTailwind-blue.svg)]()
[![GitHub](https://img.shields.io/badge/GitHub-PHclaw%2Fprompt--optimizer-black.svg)](https://github.com/PHclaw/prompt-optimizer)

> 输入你的提示词，AI 自动优化为更清晰、更具体、更有效的版本。适合 ChatGPT、Claude、Midjourney 等场景。

---

## 🎯 功能

| 模式 | 说明 |
|------|------|
| 🔍 **更具体** | 补充细节、约束条件、示例，让 prompt 更精准 |
| ✂️ **更简洁** | 去芜存菁，保留核心指令 |
| 🎯 **任务导向** | 聚焦输出格式和最终目标 |
| 🎭 **角色扮演** | 添加角色身份和场景上下文 |
| 🧠 **思维链** | 引导 AI 逐步推理再回答 |
| ⚡ **自由定制** | 输入你自己的优化要求 |

## 🖼️ 效果预览

| 视图 | 说明 |
|------|------|
| 优化结果 | 只显示优化后的 prompt |
| diff | 行级增减对比，绿色=新增，红色=删除 |
| 左右对比 | 原始 vs 优化后 并列展示 |

## 🛠 技术栈

- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- OpenAI API (GPT-4o-mini)

## 🚀 快速开始

```bash
# 克隆
git clone https://github.com/PHclaw/prompt-optimizer.git
cd prompt-optimizer

# 安装
npm install

# 运行
npm run dev

# 构建
npm run build
```

首次使用需要在界面中输入你的 OpenAI API Key（仅保存在浏览器 localStorage）。

## 📝 使用建议

- **写 Prompt 前先想清楚目标**：想要什么输出格式？需要什么角色？
- **测试不同模式**：同一个 prompt 在不同模式下结果完全不同
- **对比 diff**：看看 AI 帮你改了哪些措辞，长期能提升自己的写 Prompt 能力

## 🤝 Contributing

欢迎 PR！功能建议请开 Issue。

## 📄 License

MIT
