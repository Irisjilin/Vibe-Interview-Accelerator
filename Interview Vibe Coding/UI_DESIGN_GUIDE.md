# VIBE Interview Answer Generator - UI/UX Design Guide

## 🎨 设计理念

**品牌气质**: Linear (暗紫高级感) + Notion Mobile (文件夹分层) + Vercel Dashboard (卡片玻璃态) + Perplexity (问答卡片)

**核心原则**:
- 极简 + 卡片化
- 深色背景 + 紫色点缀
- 玻璃态效果（Glassmorphism）
- 单任务页面（One Step at a Time）

---

## 📐 整体架构

### 页面流程
```
Home (Resume Upload)
    ↓
Profile Review
    ↓
Company Folder Hub
    ├─ Add New Company
    └─ Select Company
        ├─ Company Detail
        │  ├─ Tab: Q&A (9 Questions)
        │  ├─ Tab: JD Upload
        │  └─ Tab: Interview Rounds
        └─ Answer Card (Per Question)
            ├─ English Version
            ├─ Chinese Version
            └─ Copy / Save History
```

---

## 🎯 页面设计详情

### 1️⃣ Home - Welcome & Resume Upload

**视觉要素**:
- 背景: 深紫黑渐变 `#1B0F2B → #2D1B47`
- 标题: "Welcome to VIBE"
- 子标题: "AI-powered interview answer generation"
- 三步卡片描述

**组件**:
```
┌─────────────────────────────────────────┐
│ Welcome to VIBE                         │
│ AI-powered interview answer generation  │
├─────────────────────────────────────────┤
│                                         │
│  ┌────────────────────────────────┐   │
│  │ 📤 Upload Your Resume          │   │
│  │ PDF, DOCX, or TXT format      │   │
│  │                                │   │
│  │  [Click to upload]            │   │
│  └────────────────────────────────┘   │
│                                         │
│  ✓ Parse your resume automatically     │
│  → Create company folders              │
│  ✓ Generate AI answers                 │
└─────────────────────────────────────────┘
```

**交互**:
- 拖放上传区域 (Drop zone)
- 点击打开文件选择器
- 上传后自动跳转到 Profile Review
- 动画: Fade-in (300ms)

---

### 2️⃣ Profile Review - 简历审核

**视觉要素**:
- 玻璃卡片 (Glassmorphism)
- 每个字段可编辑
- 技能标签展示

**布局**:
```
┌─────────────────────────────────────────┐
│ Your Profile                            │
│ Review and edit your resume information │
├─────────────────────────────────────────┤
│                                         │
│  ┌────────────────────────────────┐   │
│  │ John Doe        [Edit Icon]    │   │
│  │ john@example.com               │   │
│  │ +1 (555) 123-4567             │   │
│  └────────────────────────────────┘   │
│                                         │
│  ┌────────────────────────────────┐   │
│  │ Education                      │   │
│  │ Bachelor of Science in CS...   │   │
│  └────────────────────────────────┘   │
│                                         │
│  ┌────────────────────────────────┐   │
│  │ Skills                         │   │
│  │ [React] [TypeScript] [Python]  │   │
│  │ [AWS] [System Design]          │   │
│  └────────────────────────────────┘   │
│                                         │
│  [Next: Add Companies] →                │
└─────────────────────────────────────────┘
```

**卡片样式**:
- 背景: `rgba(255,255,255,0.1)` with blur
- 边框: `1px solid rgba(255,255,255,0.2)`
- 圆角: `18px`
- Hover: 背景 → `rgba(255,255,255,0.15)`, 边框 → `rgba(255,255,255,0.3)`

---

### 3️⃣ Company Folder Hub - 公司列表

**视觉要素**:
- Notion-like 文件夹列表
- "Add New Company" 按钮 (虚线边框)
- 公司卡片显示: 名称、职位、创建日期

**布局**:
```
┌─────────────────────────────────────────┐
│ Interview Folders                       │
│ Organize companies and track interviews │
├─────────────────────────────────────────┤
│                                         │
│  ┌────────────────────────────────┐   │
│  │ [+] Add New Company            │   │
│  │ Start preparing for a new int. │   │
│  └────────────────────────────────┘   │
│                                         │
│  ┌────────────────────────────────┐   │
│  │ [📁] Google                    │ ✕  │
│  │      Senior Software Engineer  │   │
│  │      Jan 29, 2026              │   │
│  └────────────────────────────────┘   │
│                                         │
│  ┌────────────────────────────────┐   │
│  │ [📁] Meta                      │ ✕  │
│  │      Product Manager           │   │
│  │      Jan 20, 2026              │   │
│  └────────────────────────────────┘   │
│                                         │
└─────────────────────────────────────────┘
```

**交互**:
- 点击公司卡片进入 Company Detail
- 点击删除按钮删除公司
- 动画: 列表按序 Fade-in (50ms stagger)

---

### 4️⃣ Company Detail - 公司详情 & Q&A 生成

**Tab 结构**:
1. **Q&A Tab** (默认)
   - 9 个问题列表
   - 点击问题进入答案生成页面

2. **JD Tab**
   - 上传 JD 文件
   - 显示已上传的 JD 内容
   - 支持图片 OCR (预留接口)

3. **Rounds Tab**
   - 面试轮次记录
   - 添加新轮次按钮

**Q&A 列表视图**:
```
┌─────────────────────────────────────────┐
│ ← Google                                │
│ Senior Software Engineer                │
├─────────────────────────────────────────┤
│  [Q&A] [JD] [Rounds]                   │
├─────────────────────────────────────────┤
│                                         │
│  ┌────────────────────────────────┐   │
│  │ Q0: Company Overview  [💬]    │   │
│  └────────────────────────────────┘   │
│                                         │
│  ┌────────────────────────────────┐   │
│  │ Q1: Tell me about yourself [💬]│   │
│  └────────────────────────────────┘   │
│                                         │
│  ┌────────────────────────────────┐   │
│  │ Q2: Why this company? [💬]    │   │
│  └────────────────────────────────┘   │
│                                         │
│  ┌────────────────────────────────┐   │
│  │ Q3: Why this role? [💬]       │   │
│  └────────────────────────────────┘   │
│                                         │
│  ... (Q4-Q8)                            │
│                                         │
└─────────────────────────────────────────┘
```

---

### 5️⃣ Answer Card - 答案生成页面

**双语切换**:
- English / 中文 按钮在答案上方
- 流畅切换动画

**卡片结构** (Perplexity 风格):
```
┌─────────────────────────────────────────┐
│                                         │
│  Q1: Tell me about yourself             │
│                                         │
│  [English] [中文]                       │
│                                         │
│  ┌────────────────────────────────┐   │
│  │ Hi, I'm John Doe. I have a     │   │
│  │ solid foundation in full-stack │   │
│  │ web development with expertise │   │
│  │ in React, TypeScript, and      │   │
│  │ Node.js. I've worked on...     │   │
│  │                                │   │
│  │ [Scrollable - max 400px]       │   │
│  └────────────────────────────────┘   │
│                                         │
│  ┌──────────────┬──────────────┐      │
│  │ [📋] Copy    │ [🔖] Save    │      │
│  └──────────────┴──────────────┘      │
│                                         │
│  ⏱️ Generated just now                │
│                                         │
├─────────────────────────────────────────┤
│  [← Previous]     [Next →]              │
│                                         │
└─────────────────────────────────────────┘
```

**Copy 功能**:
- 点击 Copy 后: 按钮变为 "Copied!"
- 2 秒后恢复原样

**Save 功能**:
- 保存答案到历史记录
- localStorage 中 QnAHistory 表

---

## 🎨 色彩系统

| 角色 | HEX | RGB | 用途 |
|------|-----|-----|------|
| 主紫色 | `#7C5CFF` | 124, 92, 255 | 按钮、强调 |
| 背景深紫 | `#1B0F2B` | 27, 15, 43 | 页面背景 |
| 背景次色 | `#2D1B47` | 45, 27, 71 | 渐变底色 |
| 粉紫强调 | `#F4DDFF` | 244, 221, 255 | 虚线边框、浅强调 |
| 浅背景 | `#F8F7FF` | 248, 247, 255 | 浅色模式 (未用) |

**渐变背景**:
```css
background: linear-gradient(135deg, #1B0F2B 0%, #2D1B47 100%);
```

---

## 🎭 玻璃态 (Glassmorphism)

所有卡片遵循以下样式:

```css
.glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 18px;
}

.glass-card:hover {
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
  transition: all 300ms ease;
}
```

---

## ✨ 动画效果

### Fade-in (进入)
```css
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
animation: fadeIn 300ms ease-out;
```

### Slide-in (答案卡片)
```css
@keyframes slideInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
animation: slideInUp 500ms ease-out;
```

### Hover (交互反馈)
```css
transition: all 300ms ease;
&:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(124, 92, 255, 0.15);
}
```

---

## 📱 响应式设计

| 屏幕宽度 | 处理方式 |
|---------|---------|
| < 640px | 单列，全宽 |
| 640-1024px | 最大宽度 768px |
| > 1024px | 最大宽度 1024px |

**核心**: 所有页面固定最大宽度为 `56rem` (896px)，保证移动体验。

---

## 🔤 排版系统

| 级别 | 大小 | 权重 | 用途 |
|------|------|------|------|
| H1 | 28px | 700 | 页面标题 |
| H2 | 24px | 600 | 卡片标题 |
| H3 | 20px | 600 | 分区标题 |
| Body | 16px | 400 | 正文 |
| Small | 14px | 400 | 副文本 |
| Hint | 12px | 400 | 辅助文字 |

**字体**: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif`

---

## 🚀 交互原则

1. **单任务页面**
   - 每页只有一个主要操作
   - 不堆砌功能

2. **清晰的导航路径**
   - 返回按钮 + 前进按钮
   - 面包屑导航（可选）

3. **即时反馈**
   - 按钮按下状态
   - Copy 成功提示
   - 加载状态

4. **无设置页**
   - 所有设置内联化
   - 编辑按钮出现在需要的地方

---

## 📦 PWA 配置

### 安装体验
- 可添加到主屏幕 (iOS + Android)
- 启动时全屏显示 (`display: standalone`)
- 主题色: `#7C5CFF`
- 背景色: `#1B0F2B`

### 图标
- 192x192 (主图标)
- 512x512 (启动画面)
- Maskable icon (adaptive)

---

## ✅ 设计检查清单

- [x] 背景使用紫黑渐变，无纯黑白
- [x] 所有卡片使用玻璃态效果
- [x] 圆角 18-20px
- [x] 清晰的颜色层级 (紫色强调)
- [x] 动画流畅，无突兀感
- [x] 文字对比度高 (白色 on 深色)
- [x] 单任务页面，不堆砌
- [x] 无"设置页"模块
- [x] 移动优先设计
- [x] PWA 完全支持

---

## 🎬 Benchmark 参考

1. **Linear** - https://linear.app/
   - 参考: 深色 + 紫色系配色，高级感

2. **Notion Mobile** - https://www.notion.so/mobile
   - 参考: 文件夹分层 + 清晰导航

3. **Vercel Dashboard** - https://vercel.com/dashboard
   - 参考: 卡片 + 玻璃态 + Hover 效果

4. **Perplexity** - https://www.perplexity.ai/
   - 参考: 问答卡片结构 + Copy 功能

---

## 📝 Notes

- 所有图片/icon 使用 Lucide React
- 不依赖外部 UI 库 (全手写 Tailwind)
- 极小化 CSS，充分利用 Tailwind utility classes
- localStorage 保存所有数据 (无后端依赖)
- 可随时接入 API 进行真实数据请求
