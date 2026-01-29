export interface Resume {
  name: string
  email: string
  phone: string
  education: string
  experience: string[]
  skills: string[]
  achievements: string[]
}

export interface CompanyFolder {
  id: string
  name: string
  position: string
  jd: string
  industry: string
  website: string
  interviewRounds: InterviewRound[]
  createdAt: Date
}

export interface InterviewRound {
  id: string
  roundNumber: number
  status: 'pending' | 'completed'
  date?: Date
}

export interface QnAHistory {
  id: string
  companyId: string
  questionId: number
  answer: string
  savedAt: Date
}

export interface CompanyInfo {
  name: string
  industry: string
  overview: string
  marketPresence: string
  businessModel: string
  customerCases: string[]
  scale: string
  companyUrl: string
}
