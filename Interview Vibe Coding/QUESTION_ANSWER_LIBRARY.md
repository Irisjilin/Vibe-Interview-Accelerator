# 9 大问题库 & 答案生成规范

## 问题库总览

VIBE 应用包含 **9 个通用面试问题**，针对每家公司的每个岗位单独生成定制化答案。

---

## 📋 完整问题库

### Q0: 公司概述 (Company Overview)
**答案语言**: 中文（可直接口播）
**字数**: 400-600 字
**内容要求**:
- 公司做什么业务
- 覆盖哪些市场/地区
- 商业模式与盈利渠道
- 客户案例（从官网提取）
- 公司规模、行业地位（引用可信来源）

**示例**:
```
谷歌是全球最大的搜索引擎和互联网广告公司。成立于 1998 年，
总部位于加州山景城。公司主要业务包括：搜索、广告、云计算、
智能硬件等多个领域。截至 2025 年，谷歌在全球 190 多个国家
运营，月活跃用户超过 18 亿。
```

**API 集成**:
```typescript
interface CompanyOverviewRequest {
  companyName: string
  position: string
  website: string
  industry: string
}

// 返回中文长段落
async function generateCompanyOverview(req: CompanyOverviewRequest) {
  return await fetch('/api/generate/company-overview', {
    method: 'POST',
    body: JSON.stringify(req)
  })
}
```

---

### Q1: 自我介绍 (Tell me about yourself)
**答案语言**: 英文（口语版） + 中文（提纲版）
**时长**: 1.5-2 分钟
**内容要求**:
- 严格匹配 JD skill requirements
- 英文是口语表达，不是书面论文
- 中文不是机翻，要自然、有面试感
- 突出 2-3 个最相关的经历

**英文示例**:
```
Hi, thanks for having me! I'm John, a full-stack engineer with 
about 4 years of experience building scalable web applications. 
Most recently, I was working at Google where I led a team of 3 
engineers to rebuild our recommendation engine, which improved 
user engagement by 25%. 

Before that, I spent 2 years at a startup doing end-to-end product 
development - everything from backend APIs to frontend interfaces. 
I'm really passionate about clean code, system design, and mentoring 
junior developers.

Your job description really resonates with me because it emphasizes 
full-stack capabilities and I believe my experience aligns perfectly 
with what you're looking for.
```

**中文提纲**:
```
• 自我介绍：4 年全栈工程师经验
• 最近经历：Google 推荐引擎项目 → 用户参与度 +25%
• 核心技能：React / Node.js / System Design / Team Leadership
• 为什么感兴趣：JD 强调全栈 = 我的核心竞争力
```

**API 集成**:
```typescript
async function generateSelfIntroduction(resume: Resume, jd: string) {
  return await fetch('/api/generate/self-introduction', {
    method: 'POST',
    body: JSON.stringify({ resume, jd })
  })
  // 返回: { en: "...", zh: "..." }
}
```

---

### Q2: 为什么选择这家公司 (Why this company?)
**答案语言**: 英文（口语版） + 中文（提纲版）
**字数**: 英文 150-200 字 / 中文 300-400 字
**内容要求**:
- 公司吸引点来自真实调研信息
- 和岗位职责强绑定
- 不要说 "我想要高薪" 这样的话
- 展现对公司文化/使命的理解

**英文示例**:
```
I'm genuinely excited about Google because of three main reasons. 
First, your commitment to AI research is inspiring—I've followed 
your papers on LLMs and I'm thrilled about contributing to projects 
that could impact billions of people.

Second, Google's engineering culture aligns with my values. Your 
emphasis on code quality, design reviews, and continuous learning 
is exactly the environment where I thrive.

Finally, this specific role in Cloud infrastructure is perfect for 
me. I've spent the last 2 years optimizing backend systems, and 
leading Google Cloud's performance initiatives would be the ideal 
next step.
```

**中文提纲**:
```
• AI 研究承诺：跟随过你们的论文，想参与 LLM 项目
• 工程文化：重视代码质量和设计评审 = 我的工作风格
• 岗位匹配：2 年后端优化经验 → 云基础设施领导 = 自然升级
```

---

### Q3: 为什么选择这个岗位 (Why this role?)
**答案语言**: 英文 + 中文双语
**字数**: 150-200 字
**内容要求**:
- 解释为什么选择这个岗位方向
- 结合自身技能迁移逻辑
- 展现职业连贯性

**英文示例**:
```
I've been doing full-stack development for 4 years, but I've 
increasingly felt drawn to the backend and infrastructure side. 
In my current role, I've been collaborating closely with the 
DevOps team on system optimization, and I realized I'm most 
passionate about scalability and performance.

This Senior Backend Engineer role aligns perfectly with that 
passion. I want to design systems that serve millions of users, 
and Meta's scale—with your focus on efficiency—is exactly where 
I want to make an impact.
```

---

### Q4: 为什么应该录用你 (Why should we hire you?)
**答案语言**: 英文 + 中文双语
**内容要求**:
- 提炼 3 个最匹配 JD 的能力点
- 每个能力点配一个 STAR-lite 经历例子

**英文示例**:
```
I think I'm a great fit for three reasons:

1. **System Design Excellence**: At Google, I designed the 
   recommendation service that improved engagement by 25%. 
   Your JD emphasizes system scalability, and this directly 
   demonstrates I can deliver.

2. **Leadership & Mentorship**: I led a team of 3 engineers 
   and conducted weekly design reviews. You're looking for 
   someone who can mentor others—I've proven this.

3. **Technical Depth**: I'm proficient in React, Node.js, and 
   Kubernetes—all mentioned in your JD. Plus, I've contributed 
   to open-source projects, showing my genuine passion for code.
```

---

### Q5: 职业发展路径 (Career goals for next 3-5 years)
**答案语言**: 英文 + 中文双语
**内容要求**:
- 未来 3-5 年规划
- 与行业路径合理衔接
- 显示野心但也要现实

**英文示例**:
```
In the next 3-5 years, I want to:

1. **Year 1-2**: Master the company's codebase and contribute 
   significantly to one major system redesign. I want to be the 
   go-to person for [specific technology stack].

2. **Year 2-3**: Take on a tech lead role. I'd love to lead a 
   small team and make architecture decisions for a key system.

3. **Year 3-5**: Either grow into a Staff Engineer role or 
   potentially move into Product Engineering. I'm passionate 
   about the business impact, not just technical excellence.

I believe working at Meta/Google would give me the scale and 
exposure to achieve these goals.
```

---

### Q6: 最有成就感的成功案例 (Greatest achievement)
**答案语言**: 英文 + 中文双语
**内容要求**:
- 来自实际的工作或实习经历
- 必须有量化数据
- 强关联岗位需求

**英文示例**:
```
My proudest achievement was leading the recommendation engine 
redesign at Google. Here's the situation:

**Situation**: Our old system used rule-based logic that became 
increasingly inefficient as our user base grew. Recommendations 
had a 2-second latency, and we were missing personalization 
opportunities.

**Task**: Redesign the system to handle 10x more QPS with lower 
latency.

**Action**: I proposed an ML-based approach using collaborative 
filtering. I designed the new architecture, implemented 70% of 
the code, and led cross-team coordination with ML and Infrastructure.

**Result**: Reduced latency to 200ms, increased click-through rate 
by 25%, and the system now handles 100K QPS. This project impacted 
millions of users globally.

What I'm most proud of is not just the technical solution, but 
how I communicated the vision to stakeholders and brought different 
teams together.
```

---

### Q7: 最大的挑战 (Biggest challenge)
**答案语言**: 英文 + 中文双语
**内容要求**:
- 情境来自实际的项目/挑战
- 展现 resilience + learning ability
- 与 JD 中的难点对应

**英文示例**:
```
One of my biggest challenges was during my internship at Startup 
XYZ. We were building a real-time data processing pipeline, but 
I drastically underestimated the complexity of handling edge cases.

**The Challenge**: My initial implementation worked fine with 
100K events/sec, but broke down at 500K. I discovered that my 
queue management strategy had fundamental flaws.

**How I handled it**: Rather than panic, I:
1. Took time to understand the bottleneck through profiling
2. Studied how companies like Kafka handle this problem
3. Completely rewrote the queue management logic

**The outcome**: The new system handled 1M+ events/sec reliably. 
More importantly, I learned to think about edge cases earlier and 
not be afraid of admitting when I need to refactor.

I view challenges as learning opportunities. Your JD mentions 
handling complex distributed systems—challenges like this motivate 
me to grow.
```

---

### Q8: 为什么跨行业投递 (Why this industry shift?)
**答案语言**: 英文 + 中文双语
**内容要求**:
- 针对"跨行业投递"专门写
- 不复用其他答案
- 强调 transferable skills + interest driver

**英文示例**:
```
[This question only applies if the person is switching industries]

I've been in fintech for 3 years, and while I enjoyed the work, 
I realized my true passion lies in consumer products and AI. 
Here's why I'm making this move:

**Passion Alignment**: I've always been more excited about building 
products that directly impact users rather than backend financial 
systems. Your company's AI-powered features align with where I want 
to focus my energy.

**Transferable Skills**:
- Fintech demanded extreme reliability → I'm excellent at writing 
  robust systems
- Fintech required deep system thinking → I can architect complex 
  platforms
- Fintech had tight deadlines → I'm comfortable with fast-paced 
  environments

**Long-term Vision**: I'm not jumping around randomly. I've thought 
about this for a year, contributed to several AI projects on the 
side, and I'm committed to this direction.

I believe my fintech background actually makes me a stronger 
engineer for this role, because I understand reliability, scalability, 
and the consequences of bugs.
```

---

## 🔄 答案生成 API 设计

### 请求格式 (Mock)
```typescript
interface GenerateAnswerRequest {
  questionId: number              // 0-8
  resume: Resume                  // 用户简历
  company: CompanyFolder          // 公司信息
  companyResearch?: {             // 公司调研信息
    overview: string
    businessModel: string
    recentNews: string[]
    employees: number
  }
  language?: 'en' | 'zh'          // 主语言
}

interface Answer {
  en: string        // 英文答案
  zh: string        // 中文答案
  timestamp: Date
  metadata: {
    questionId: number
    companyId: string
    characterCount: { en: number; zh: number }
  }
}
```

### 实现位置
```typescript
// App.tsx 中的 getMockAnswer 函数
const getMockAnswer = (questionId: number) => {
  const answers: Record<number, { en: string; zh: string }> = {
    0: { en: "...", zh: "..." },
    1: { en: "...", zh: "..." },
    // ... 等等
  }
  return answers[questionId]
}

// 升级为真实 API:
const generateAnswer = async (questionId: number) => {
  const response = await fetch('/api/generate-answer', {
    method: 'POST',
    body: JSON.stringify({
      questionId,
      resume,
      company: selectedCompany,
      language: activeLanguage
    })
  })
  return await response.json()
}
```

---

## 🎯 内容质量标准

### 检查清单

对于每个生成的答案，必须检查：

- [ ] **真实性**: 答案基于真实信息，不是泛泛之谈
- [ ] **个性化**: 对该公司/岗位做了针对性定制
- [ ] **相关性**: 与 JD 和简历紧密结合
- [ ] **可口播性**: 能自然说出，不冗长
- [ ] **双语质量**: 中文不是机翻，有自然表达
- [ ] **深度**: 展现了真实的思考和经验
- [ ] **量化指标**: 有数据支持 (如果是成就案例)
- [ ] **无通用模板**: 避免"我对贵公司很感兴趣"这类套话

---

## 💡 集成流程

### 步骤 1: 前端发送请求
```typescript
// AnswerCard.tsx 或 CompanyDetail.tsx
const handleGenerateAnswer = async (questionId: number) => {
  setLoading(true)
  try {
    const answer = await fetch('/api/generate-answer', {
      method: 'POST',
      body: JSON.stringify({
        questionId,
        resume,
        company: selectedCompany
      })
    }).then(r => r.json())
    
    setAnswer(answer)
    setAnswerState({ companyId: selectedCompany.id, questionId })
    setStep('answer')
  } finally {
    setLoading(false)
  }
}
```

### 步骤 2: 后端调用 AI API
```typescript
// 后端 (Node.js/Python)
app.post('/api/generate-answer', async (req, res) => {
  const { questionId, resume, company } = req.body
  
  // 构造 Prompt
  const prompt = buildPrompt(questionId, resume, company)
  
  // 调用 OpenAI / Claude / 其他 LLM
  const response = await openai.createCompletion({
    model: "gpt-4",
    prompt,
    temperature: 0.7,
    max_tokens: 1000
  })
  
  // 返回答案
  res.json({
    en: response.choices[0].text,
    zh: await translateToChineseAndNaturalize(response.choices[0].text)
  })
})
```

### 步骤 3: 前端显示答案
```typescript
// App.tsx
const [answer, setAnswer] = React.useState<{ en: string; zh: string } | null>(null)

if (step === 'answer' && answer) {
  return (
    <AnswerCard
      questionId={answerState.questionId}
      englishAnswer={answer.en}
      chineseAnswer={answer.zh}
      onSave={() => storage.saveQnA({
        id: generateUUID(),
        companyId: selectedCompany.id,
        questionId: answerState.questionId,
        answer: answer.en,  // 或 answer.zh
        savedAt: new Date()
      })}
    />
  )
}
```

---

## 🚀 完全 Mock 实现 (当前)

目前应用使用完全 Mock 答案。如要测试，直接运行即可看到示例答案。

要替换为真实 API，只需修改 `App.tsx` 中的 `getMockAnswer()` 函数即可。

---

这就是完整的问题库和答案生成系统！🎉
