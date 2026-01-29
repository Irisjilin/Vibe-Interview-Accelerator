import { Resume, CompanyFolder, QnAHistory } from '../types'

const RESUME_KEY = 'vibe_resume'
const COMPANIES_KEY = 'vibe_companies'
const QNA_HISTORY_KEY = 'vibe_qna_history'

export const storage = {
  // Resume operations
  getResume: (): Resume | null => {
    const data = localStorage.getItem(RESUME_KEY)
    return data ? JSON.parse(data) : null
  },

  saveResume: (resume: Resume): void => {
    localStorage.setItem(RESUME_KEY, JSON.stringify(resume))
  },

  clearResume: (): void => {
    localStorage.removeItem(RESUME_KEY)
  },

  // Company folder operations
  getCompanies: (): CompanyFolder[] => {
    const data = localStorage.getItem(COMPANIES_KEY)
    return data ? JSON.parse(data) : []
  },

  saveCompanies: (companies: CompanyFolder[]): void => {
    localStorage.setItem(COMPANIES_KEY, JSON.stringify(companies))
  },

  addCompany: (company: CompanyFolder): void => {
    const companies = storage.getCompanies()
    companies.push(company)
    storage.saveCompanies(companies)
  },

  updateCompany: (id: string, company: Partial<CompanyFolder>): void => {
    const companies = storage.getCompanies()
    const index = companies.findIndex(c => c.id === id)
    if (index !== -1) {
      companies[index] = { ...companies[index], ...company }
      storage.saveCompanies(companies)
    }
  },

  deleteCompany: (id: string): void => {
    const companies = storage.getCompanies().filter(c => c.id !== id)
    storage.saveCompanies(companies)
  },

  getCompanyById: (id: string): CompanyFolder | undefined => {
    return storage.getCompanies().find(c => c.id === id)
  },

  // QnA history
  getQnAHistory: (): QnAHistory[] => {
    const data = localStorage.getItem(QNA_HISTORY_KEY)
    return data ? JSON.parse(data) : []
  },

  saveQnA: (qna: QnAHistory): void => {
    const history = storage.getQnAHistory()
    history.push(qna)
    localStorage.setItem(QNA_HISTORY_KEY, JSON.stringify(history))
  },

  getQnAByCompany: (companyId: string): QnAHistory[] => {
    return storage.getQnAHistory().filter(q => q.companyId === companyId)
  },
}
