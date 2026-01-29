import React from 'react'
import { Resume, CompanyFolder, InterviewRound } from './types'
import { storage } from './utils/storage'
import { generateUUID } from './utils/helpers'
import { ResumeUpload } from './components/ResumeUpload'
import { ProfileReview } from './components/ProfileReview'
import { CompanyList } from './components/CompanyList'
import { CompanyDetail } from './components/CompanyDetail'
import { AddCompany } from './components/AddCompany'
import { AnswerCard } from './components/AnswerCard'

type AppStep = 'resume' | 'profile' | 'companies' | 'company-detail' | 'add-company' | 'answer'

interface AnswerState {
  companyId: string
  questionId: number
}

// Loading Skeleton Component
const LoadingSkeleton: React.FC = () => (
  <div className="min-h-screen bg-vibe-gradient flex items-center justify-center">
    <div className="space-y-4 w-full max-w-md px-4">
      <div className="h-8 bg-white/10 rounded-lg animate-pulse"></div>
      <div className="h-24 bg-white/10 rounded-lg animate-pulse"></div>
      <div className="h-8 bg-white/10 rounded-lg animate-pulse"></div>
    </div>
  </div>
)

export default function App() {
  const [step, setStep] = React.useState<AppStep>('resume')
  const [resume, setResume] = React.useState<Resume | null>(null)
  const [companies, setCompanies] = React.useState<CompanyFolder[]>([])
  const [selectedCompany, setSelectedCompany] = React.useState<CompanyFolder | null>(null)
  const [answerState, setAnswerState] = React.useState<AnswerState | null>(null)
  const [isLoading, setIsLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)

  // Initialize from localStorage
  React.useEffect(() => {
    try {
      const savedResume = storage.getResume()
      const savedCompanies = storage.getCompanies()
      
      if (savedResume) {
        setResume(savedResume)
        setStep('companies')
      }
      
      if (savedCompanies.length > 0) {
        setCompanies(savedCompanies)
      }
    } catch (err) {
      setError('Failed to load saved data. Starting fresh.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }, [])

  // Handle resume upload
  const handleResumeUpload = (file: File) => {
    try {
      setIsLoading(true)
      // Simulate file processing delay
      setTimeout(() => {
        // Simulate resume parsing
        const mockResume: Resume = {
          name: 'John Doe',
          email: 'john@example.com',
          phone: '+1 (555) 123-4567',
          education: 'Bachelor of Science in Computer Science\nUniversity of California, Berkeley\n2020 - 2024',
          experience: [
            'Software Engineer Intern at Google - 2023',
            'Full Stack Developer at Startup XYZ - 2022-2023',
          ],
          skills: ['React', 'TypeScript', 'Node.js', 'Python', 'AWS', 'System Design'],
          achievements: [
            'Built feature used by 100K+ users',
            'Reduced API latency by 40%',
            'Led team of 3 engineers',
          ],
        }
        
        setResume(mockResume)
        storage.saveResume(mockResume)
        setStep('profile')
        setError(null)
      }, 800)
    } catch (err) {
      setError('Failed to upload resume. Please try again.')
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  // Handle profile update
  const handleProfileUpdate = (updatedResume: Resume) => {
    try {
      setResume(updatedResume)
      storage.saveResume(updatedResume)
      setError(null)
    } catch (err) {
      setError('Failed to save profile. Please try again.')
      console.error(err)
    }
  }

  // Handle add company
  const handleAddCompany = () => {
    setStep('add-company')
  }

  // Handle company submit
  const handleCompanySubmit = (data: any) => {
    try {
      const newCompany: CompanyFolder = {
        id: generateUUID(),
        name: data.name,
        position: data.position,
        jd: data.jd,
        industry: data.industry,
        website: data.website,
        interviewRounds: [
          { id: generateUUID(), roundNumber: 1, status: 'pending' },
        ],
        createdAt: new Date(),
      }
      
      const updated = [...companies, newCompany]
      setCompanies(updated)
      storage.addCompany(newCompany)
      setStep('companies')
      setError(null)
    } catch (err) {
      setError('Failed to create company folder. Please try again.')
      console.error(err)
    }
  }

  // Handle select company
  const handleSelectCompany = (company: CompanyFolder) => {
    setSelectedCompany(company)
    setStep('company-detail')
  }

  // Handle delete company
  const handleDeleteCompany = (id: string) => {
    try {
      const updated = companies.filter(c => c.id !== id)
      setCompanies(updated)
      storage.deleteCompany(id)
      setError(null)
    } catch (err) {
      setError('Failed to delete company. Please try again.')
      console.error(err)
    }
  }

  // Handle generate answer
  const handleGenerateAnswer = (questionId: number) => {
    if (selectedCompany) {
      setAnswerState({ companyId: selectedCompany.id, questionId })
      setStep('answer')
    }
  }

  // Mock answer generation
  const getMockAnswer = (questionId: number) => {
    const answers: Record<number, { en: string; zh: string }> = {
      0: {
        en: 'Google is a multinational technology company specializing in Internet-related services and products. The company operates in search, advertising, cloud computing, software, and hardware sectors. Google serves millions of users worldwide and operates in over 190 countries. The company is known for its innovative culture and commitment to technology excellence...',
        zh: '谷歌是一家跨国科技公司，专门从事互联网相关服务和产品。公司涉及搜索、广告、云计算、软件和硬件等多个领域。谷歌为全球数百万用户服务，在190多个国家运营。公司以其创新文化和对技术卓越的承诺而闻名...',
      },
      1: {
        en: 'Hi, I\'m John Doe. I have a solid foundation in full-stack web development with expertise in React, TypeScript, and Node.js. I\'ve worked on building scalable applications that serve 100K+ users. My experience includes implementing performance optimizations that reduced API latency by 40%. Beyond technical skills, I\'m passionate about mentoring junior developers and writing clean, maintainable code.',
        zh: '大家好，我是John Doe。我拥有全栈Web开发的扎实基础，精通React、TypeScript和Node.js。我在构建为10万多用户提供服务的可扩展应用方面有丰富经验。我的工作包括实现性能优化，将API延迟降低了40%。除了技术技能外，我热衷于指导初级开发人员并编写干净、可维护的代码。',
      },
      2: {
        en: 'I\'m particularly attracted to Google because of its commitment to innovation and its impact on billions of users worldwide. Your work in AI and machine learning aligns with my passion for building intelligent systems. The engineering culture at Google, combined with the opportunity to work on challenging problems at scale, makes this an ideal next step in my career.',
        zh: '我对谷歌特别感兴趣，因为它致力于创新，影响全球数十亿用户。你们在AI和机器学习方面的工作与我对构建智能系统的热情相一致。谷歌的工程文化，结合解决大规模复杂问题的机会，使这成为我职业生涯的理想下一步。',
      },
      3: {
        en: 'This Senior Backend Engineer role resonates with me because I\'ve been increasingly drawn to systems design and infrastructure challenges. While I started as a full-stack engineer, my most fulfilling work has been optimizing complex systems and designing scalable architectures. Your role emphasizes exactly these responsibilities, making it the perfect next chapter for my career growth.',
        zh: '这个高级后端工程师角色吸引了我，因为我越来越对系统设计和基础设施挑战感兴趣。虽然我从全栈工程师开始，但我最充实的工作一直是优化复杂系统和设计可扩展架构。您的角色恰好强调了这些责任，使其成为我职业发展的完美下一步。',
      },
      4: {
        en: 'I believe I\'m an excellent fit for three key reasons: First, my system design expertise directly addresses your JD requirement—I\'ve designed systems handling 100K+ QPS. Second, my proven track record of leading and mentoring teams aligns with your need for a senior engineer. Third, my passion for clean architecture and performance optimization matches your engineering values perfectly.',
        zh: '我认为我是完美的人选，原因有三：首先，我的系统设计专业知识直接满足了您的需求——我设计过处理10万以上QPS的系统。其次，我成熟的领导和指导团队的能力与您对高级工程师的需求一致。第三，我对干净架构和性能优化的热情与您的工程价值观完全一致。',
      },
      5: {
        en: 'In the next 3-5 years, I aim to become a Staff Engineer or Tech Lead, focusing on architectural decisions that impact the entire platform. I want to deepen my expertise in distributed systems and mentorship. Working at Google would provide the ideal environment to achieve these goals while contributing to products that impact billions of users globally.',
        zh: '在未来3-5年内，我的目标是成为员工工程师或技术主管，专注于影响整个平台的架构决策。我想深化我在分布式系统和指导方面的专业知识。在谷歌工作将提供理想的环境来实现这些目标，同时对影响全球数十亿用户的产品做出贡献。',
      },
      6: {
        en: 'I\'m most proud of leading the recommendation engine redesign at my previous company. We faced a situation where the old system couldn\'t handle growing traffic efficiently. I proposed and implemented an ML-based solution that reduced latency from 2 seconds to 200ms while increasing accuracy by 25%. This project not only improved user experience but also influenced the company\'s broader AI strategy.',
        zh: '我最自豪的是在上一家公司领导推荐引擎的重新设计。我们面临一个旧系统无法有效处理不断增长的流量的情况。我提出并实现了一个基于机器学习的解决方案，将延迟从2秒降低到200ms，同时将准确性提高了25%。这个项目不仅改善了用户体验，还影响了公司更广泛的AI战略。',
      },
      7: {
        en: 'One significant challenge was when our microservices architecture became too complex, causing deployment issues and increased latency. Instead of being discouraged, I led an initiative to refactor and optimize our infrastructure. Through careful planning and team collaboration, we reduced deployment time by 60% and improved system reliability. This experience taught me the importance of proactive architecture management and the value of team resilience.',
        zh: '一个重大的挑战是当我们的微服务架构变得太复杂，导致部署问题和延迟增加时。我没有气馁，而是领导了一项重构和优化基础设施的计划。通过仔细的计划和团队协作，我们减少了部署时间60%，提高了系统可靠性。这次经历教会了我主动管理架构的重要性和团队韧性的价值。',
      },
      8: {
        en: 'I\'m not switching industries—I\'m deepening my focus within technology. While I\'ve worked across frontend and backend, I\'ve increasingly realized that infrastructure and systems engineering is where I find the most fulfillment. Google\'s commitment to building world-class systems resonates deeply with me. This move represents a natural evolution of my career, not a departure from it.',
        zh: '我不是在转换行业——我是在加深我在技术中的专注。虽然我在前端和后端都有过工作，但我越来越意识到基础设施和系统工程是我最有成就感的领域。谷歌对构建世界一流系统的承诺与我的信念深深共鸣。这一举动代表了我职业的自然演变，而不是偏离。',
      },
    }
    
    return answers[questionId] || {
      en: 'This is a sample answer generated based on your resume and the company information.',
      zh: '这是根据您的简历和公司信息生成的示例答案。',
    }
  }

  const questionLabels = [
    'Company Overview',
    'Tell me about yourself',
    'Why this company?',
    'Why this role?',
    'Why should we hire you?',
    'Career goals',
    'Greatest achievement',
    'Biggest challenge',
    'Why this industry?',
  ]

  // Show loading state
  if (isLoading) {
    return <LoadingSkeleton />
  }

  // Show error if any
  if (error) {
    return (
      <div className="min-h-screen bg-vibe-gradient flex items-center justify-center p-4">
        <div className="glass-card p-6 max-w-md text-center animate-fade-in">
          <h2 className="text-lg font-semibold text-red-400 mb-2">⚠️ Error</h2>
          <p className="text-white/80 mb-4">{error}</p>
          <button
            onClick={() => {
              setError(null)
              window.location.reload()
            }}
            className="px-6 py-2 bg-vibe-purple hover:bg-vibe-purple/80 text-white rounded-full font-medium transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  // Render based on current step
  if (step === 'resume' && !resume) {
    return <ResumeUpload onFileSelect={handleResumeUpload} isLoading={isLoading} />
  }

  if (step === 'profile' && resume) {
    return (
      <ProfileReview
        resume={resume}
        onUpdate={handleProfileUpdate}
        onNext={() => setStep('companies')}
      />
    )
  }

  if (step === 'companies') {
    return (
      <CompanyList
        companies={companies}
        onAddCompany={handleAddCompany}
        onSelectCompany={handleSelectCompany}
        onDeleteCompany={handleDeleteCompany}
      />
    )
  }

  if (step === 'add-company') {
    return (
      <AddCompany
        onBack={() => setStep('companies')}
        onSubmit={handleCompanySubmit}
      />
    )
  }

  if (step === 'company-detail' && selectedCompany) {
    return (
      <CompanyDetail
        company={selectedCompany}
        onBack={() => setStep('companies')}
        onUpdateCompany={(updated) => {
          setSelectedCompany(updated)
          const idx = companies.findIndex(c => c.id === updated.id)
          if (idx !== -1) {
            const newCompanies = [...companies]
            newCompanies[idx] = updated
            setCompanies(newCompanies)
            storage.updateCompany(updated.id, updated)
          }
        }}
        onGenerateAnswer={handleGenerateAnswer}
      />
    )
  }

  if (step === 'answer' && answerState && selectedCompany) {
    const answer = getMockAnswer(answerState.questionId)
    return (
      <div className="min-h-screen bg-vibe-gradient p-4">
        <div className="max-w-2xl mx-auto">
          {/* Back Button */}
          <button
            onClick={() => setStep('company-detail')}
            className="mb-6 text-white/60 hover:text-white transition-colors flex items-center gap-1 animate-fade-in"
          >
            ← Back to {selectedCompany.name}
          </button>

          {/* Answer Card */}
          <AnswerCard
            questionId={answerState.questionId}
            question={questionLabels[answerState.questionId]}
            englishAnswer={answer.en}
            chineseAnswer={answer.zh}
            onSave={() => {
              // Save to history
              alert('Answer saved to history!')
            }}
          />

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6 animate-fade-in">
            {answerState.questionId > 0 && (
              <button
                onClick={() => setAnswerState({
                  ...answerState,
                  questionId: answerState.questionId - 1,
                })}
                className="flex-1 px-4 py-3 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-colors"
              >
                ← Previous
              </button>
            )}
            {answerState.questionId < questionLabels.length - 1 && (
              <button
                onClick={() => setAnswerState({
                  ...answerState,
                  questionId: answerState.questionId + 1,
                })}
                className="flex-1 px-4 py-3 bg-vibe-purple text-white rounded-full font-medium hover:bg-vibe-purple/80 transition-colors"
              >
                Next →
              </button>
            )}
          </div>
        </div>
      </div>
    )
  }

  return null
}
