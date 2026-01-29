# 路由地图与状态管理

## 应用状态流转图

```
┌──────────────────────────────────────────────────────────────┐
│                    VIBE Interview App                        │
│                  State Management (App.tsx)                  │
└──────────────────────────────────────────────────────────────┘
                              │
                    ┌─────────┴──────────┐
                    │   step (AppStep)   │
                    └────────┬───────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
    [resume]            [profile]           [companies]
        │                    │                    │
        │ onFileSelect      │ onUpdate/onNext     │ onAddCompany
        │                    │                    │ onSelectCompany
        ▼                    ▼                    ▼
   [ParseResume]       [ProfileReview]    [CompanyList]
        │                    │                    │
        └────────┬───────────┴────────┬───────────┘
                 │                    │
              [resume]           [companies]
              
              ▼
          [add-company]  ◄─ 创建新公司
              │
              │ onSubmit
              ▼
          [CompanyFolder]  + localStorage.addCompany()
          
          ▼
          
    [company-detail]  ◄─ 选择公司查看详情
          │
          │ onGenerateAnswer(questionId)
          │
          ▼
    [answer]  ◄─ 答案卡片视图
          │
          │ 双语切换 / Copy / Save
          │
          ▼
    [localStorage.saveQnA()]
```

---

## 页面路由详情

### 1. `step = "resume"`
**组件**: `ResumeUpload`
**状态**: `resume = null`
**进入条件**: 初始加载且 localStorage 中无 resume
**触发事件**:
- `onFileSelect(file)` → 模拟解析 → 设置 resume → 跳转到 "profile"

**关键代码**:
```typescript
const handleResumeUpload = (file: File) => {
  const mockResume: Resume = {
    name: 'John Doe',
    email: 'john@example.com',
    // ...
  }
  setResume(mockResume)
  storage.saveResume(mockResume)
  setStep('profile')
}
```

---

### 2. `step = "profile"`
**组件**: `ProfileReview`
**依赖**: `resume` (非 null)
**进入条件**: 有 resume 数据
**触发事件**:
- `onUpdate(resume)` → 更新简历信息
- `onNext()` → 跳转到 "companies"

**关键逻辑**:
- 显示可编辑的简历字段
- 编辑模式切换
- 保存更改到 localStorage

---

### 3. `step = "companies"`
**组件**: `CompanyList`
**状态**: `companies: CompanyFolder[]`
**进入条件**: resume 已存在或用户完成 profile 审核
**触发事件**:
- `onAddCompany()` → 跳转到 "add-company"
- `onSelectCompany(company)` → 设置 selectedCompany → 跳转到 "company-detail"
- `onDeleteCompany(id)` → 从 companies 数组删除 + localStorage 更新

**特色**:
- Notion-like 文件夹视图
- 虚线 "Add New" 按钮
- 删除按钮 (hover 出现)

---

### 4. `step = "add-company"`
**组件**: `AddCompany`
**表单字段**:
- `name` (必填) - 公司名称
- `position` (必填) - 职位
- `industry` (可选) - 行业
- `website` (可选) - 公司网站
- `jd` (可选) - 职位描述

**触发事件**:
- `onSubmit(formData)` → 创建 CompanyFolder → 添加到 companies → 跳转回 "companies"
- `onBack()` → 返回到 "companies"

**关键代码**:
```typescript
const handleCompanySubmit = (data: any) => {
  const newCompany: CompanyFolder = {
    id: generateUUID(),
    name: data.name,
    position: data.position,
    // ...
    interviewRounds: [
      { id: generateUUID(), roundNumber: 1, status: 'pending' }
    ],
    createdAt: new Date(),
  }
  setCompanies([...companies, newCompany])
  storage.addCompany(newCompany)
  setStep('companies')
}
```

---

### 5. `step = "company-detail"`
**组件**: `CompanyDetail`
**依赖**: `selectedCompany` (非 null)
**Tab 结构**:

#### Tab 1: Q&A (默认)
- 显示 9 个问题列表
- 点击进入 "answer" 状态

#### Tab 2: JD
- 显示已上传的 JD 内容
- 或上传新 JD 文件

#### Tab 3: Rounds
- 显示面试轮次列表
- "Add Round" 按钮

**触发事件**:
- `onBack()` → 返回到 "companies"
- `onGenerateAnswer(questionId)` → 设置 answerState → 跳转到 "answer"
- `onUpdateCompany(company)` → 更新 selectedCompany + 更新 companies 数组

---

### 6. `step = "answer"`
**组件**: `AnswerCard`
**依赖**: `answerState: { companyId, questionId }`
**显示内容**:
- 问题标题
- 英文答案 / 中文答案 (双语切换)
- Copy 按钮 (点击后 2s 内显示 "Copied!")
- Save 按钮 (保存到历史)

**答案数据流**:
```typescript
const answer = getMockAnswer(answerState.questionId)
// 返回: { en: "...", zh: "..." }

// 触发事件:
// - Copy: navigator.clipboard.writeText(answer)
// - Save: storage.saveQnA(qna)
```

**导航**:
- Previous 按钮 (如果 questionId > 0)
- Next 按钮 (如果 questionId < 8)
- 回到 company-detail (点击返回)

---

## 状态类型定义

```typescript
type AppStep = 'resume' | 'profile' | 'companies' | 'add-company' 
            | 'company-detail' | 'answer'

interface Resume {
  name: string
  email: string
  phone: string
  education: string
  experience: string[]
  skills: string[]
  achievements: string[]
}

interface CompanyFolder {
  id: string
  name: string
  position: string
  jd: string
  industry: string
  website: string
  interviewRounds: InterviewRound[]
  createdAt: Date
}

interface InterviewRound {
  id: string
  roundNumber: number
  status: 'pending' | 'completed'
  date?: Date
}

interface QnAHistory {
  id: string
  companyId: string
  questionId: number
  answer: string
  savedAt: Date
}

interface AnswerState {
  companyId: string
  questionId: number
}
```

---

## localStorage 数据结构

### 1. vibe_resume
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1 (555) 123-4567",
  "education": "BS Computer Science, UC Berkeley",
  "experience": [
    "Senior Engineer at Google",
    "Full Stack Dev at Startup XYZ"
  ],
  "skills": ["React", "TypeScript", "Node.js", "Python"],
  "achievements": [
    "Built feature for 100K+ users",
    "Reduced latency by 40%"
  ]
}
```

### 2. vibe_companies
```json
[
  {
    "id": "uuid-1",
    "name": "Google",
    "position": "Senior Software Engineer",
    "jd": "We are looking for...",
    "industry": "Technology",
    "website": "https://google.com",
    "interviewRounds": [
      {
        "id": "uuid-1-1",
        "roundNumber": 1,
        "status": "pending",
        "date": null
      }
    ],
    "createdAt": "2026-01-29T10:00:00Z"
  }
]
```

### 3. vibe_qna_history
```json
[
  {
    "id": "uuid-history-1",
    "companyId": "uuid-1",
    "questionId": 1,
    "answer": "Hi, I'm John Doe...",
    "savedAt": "2026-01-29T10:30:00Z"
  }
]
```

---

## 关键函数流程

### 简历上传流程
```
用户点击上传
    ↓
handleResumeUpload(file)
    ↓
模拟解析 (real: 调用后端 API)
    ↓
生成 mockResume 对象
    ↓
setResume(mockResume)
    ↓
storage.saveResume(mockResume)
    ↓
setStep('profile')
```

### 创建公司流程
```
用户点击 "Add New Company"
    ↓
setStep('add-company')
    ↓
显示 AddCompany 表单
    ↓
用户填写表单 → handleCompanySubmit(formData)
    ↓
生成新 CompanyFolder
    ↓
setCompanies([...companies, newCompany])
    ↓
storage.addCompany(newCompany)
    ↓
setStep('companies')
```

### 答案生成流程
```
用户在 CompanyDetail 点击问题
    ↓
handleGenerateAnswer(questionId)
    ↓
setAnswerState({ companyId, questionId })
    ↓
setStep('answer')
    ↓
显示 AnswerCard
    ↓
getMockAnswer(questionId) 返回双语答案
    ↓
用户可 Copy / Save / 浏览其他问题
```

---

## 性能优化注意

1. **避免不必要的重新渲染**
   - 使用 `React.memo()` 包装组件
   - 使用 `useCallback()` 缓存函数

2. **localStorage 操作**
   - 只在必要时保存 (onUpdate / onSubmit)
   - 初始化时只读一次 (useEffect)

3. **列表渲染**
   - 为动画添加 delay: `style={{ animationDelay: idx * 50ms }}`
   - 使用 `index` 作为 key 仅在不排序的列表中使用

---

## 调试技巧

### 查看当前状态
```javascript
// 在浏览器控制台运行
localStorage.getItem('vibe_resume')
localStorage.getItem('vibe_companies')
localStorage.getItem('vibe_qna_history')
```

### 重置所有数据
```javascript
localStorage.clear()
location.reload()
```

### 模拟不同场景

**场景 1: 全新用户**
```javascript
localStorage.clear()
location.reload()
// 应显示 Resume Upload 页面
```

**场景 2: 已有简历但无公司**
```javascript
localStorage.removeItem('vibe_companies')
location.reload()
// 应显示 Company Folders 页面 (空)
```

**场景 3: 完整数据**
```javascript
// 正常使用应用，所有数据会自动保存
```

---

这就是完整的路由和状态管理系统！🎉
