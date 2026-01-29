import React from 'react'
import { CompanyFolder, InterviewRound } from '../types'
import { Upload, MessageSquare, Calendar, Plus, ArrowLeft, FileText, CheckCircle2, Clock } from 'lucide-react'

interface CompanyDetailProps {
  company: CompanyFolder
  onBack: () => void
  onUpdateCompany: (company: CompanyFolder) => void
  onGenerateAnswer: (questionId: number) => void
}

export const CompanyDetail: React.FC<CompanyDetailProps> = ({
  company,
  onBack,
  onUpdateCompany,
  onGenerateAnswer,
}) => {
  const [activeTab, setActiveTab] = React.useState<'qa' | 'jd' | 'rounds'>('qa')
  const [jdFile, setJdFile] = React.useState<File | null>(null)
  const [newRound, setNewRound] = React.useState(false)

  const questions = [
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

  const handleAddRound = () => {
    const newRoundData: InterviewRound = {
      id: Math.random().toString(36).substr(2, 9),
      roundNumber: company.interviewRounds.length + 1,
      status: 'pending',
    }
    const updated = {
      ...company,
      interviewRounds: [...company.interviewRounds, newRoundData],
    }
    onUpdateCompany(updated)
    setNewRound(false)
  }

  const handleCompleteRound = (roundId: string) => {
    const updated = {
      ...company,
      interviewRounds: company.interviewRounds.map(r =>
        r.id === roundId ? { ...r, status: 'completed' as const } : r
      ),
    }
    onUpdateCompany(updated)
  }

  return (
    <div className="min-h-screen bg-vibe-gradient p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 animate-fade-in">
          <button
            onClick={onBack}
            className="text-white/60 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div className="flex-1 min-w-0">
            <h1 className="text-2xl font-bold truncate">{company.name}</h1>
            <p className="text-white/60 text-sm truncate">{company.position}</p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="glass-card p-1 mb-6 flex gap-1 rounded-full grid grid-cols-3 animate-fade-in">
          {[
            { id: 'qa', label: '问答', icon: MessageSquare, badge: questions.length },
            { id: 'jd', label: 'JD', icon: FileText, badge: company.jd ? 1 : 0 },
            { id: 'rounds', label: '轮次', icon: Calendar, badge: company.interviewRounds.length },
          ].map(({ id, label, icon: Icon, badge }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id as any)}
              className={`py-3 px-2 rounded-full transition-all text-sm font-medium flex items-center justify-center gap-2 relative ${
                activeTab === id
                  ? 'bg-vibe-purple text-white shadow-lg shadow-vibe-purple/30'
                  : 'text-white/60 hover:text-white/80'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{label}</span>
              {badge > 0 && (
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  activeTab === id ? 'bg-white/20' : 'bg-vibe-purple/30'
                }`}>
                  {badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'qa' && (
          <div className="space-y-3">
            {questions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => onGenerateAnswer(idx)}
                className="w-full glass-card glass-card-hover p-4 text-left animate-fade-in hover:bg-white/15 transition-all transform hover:scale-[1.02]"
                style={{ animationDelay: `${idx * 30}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">Q{idx}: {q}</p>
                    <p className="text-xs text-white/40 mt-1">点击生成个性化答案</p>
                  </div>
                  <MessageSquare className="w-5 h-5 text-vibe-purple flex-shrink-0 ml-3" />
                </div>
              </button>
            ))}
          </div>
        )}

        {activeTab === 'jd' && (
          <div className="glass-card p-6 animate-fade-in">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-vibe-purple" />
              Job Description
            </h3>
            {company.jd ? (
              <div className="space-y-4">
                <div className="bg-white/5 p-4 rounded-xl max-h-96 overflow-y-auto border border-white/10">
                  <p className="text-white/80 whitespace-pre-wrap text-sm leading-relaxed">{company.jd}</p>
                </div>
                <button
                  onClick={() => setJdFile(null)}
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  ✓ JD Loaded
                </button>
              </div>
            ) : (
              <label className="border-2 border-dashed border-vibe-pink/30 rounded-xl p-8 text-center cursor-pointer hover:border-vibe-pink/50 hover:bg-vibe-pink/5 transition-all block">
                <Upload className="w-10 h-10 text-vibe-purple mx-auto mb-3" />
                <p className="text-sm text-white/60 mb-2">Upload JD (PDF/DOCX/TXT/Image)</p>
                <p className="text-xs text-white/40">Paste text or upload file</p>
                <input
                  type="file"
                  onChange={(e) => setJdFile(e.target.files?.[0] || null)}
                  className="hidden"
                  accept=".pdf,.docx,.txt,.png,.jpg,.jpeg"
                />
              </label>
            )}
          </div>
        )}

        {activeTab === 'rounds' && (
          <div className="space-y-3">
            {company.interviewRounds.map((round, idx) => (
              <div
                key={round.id}
                className="glass-card p-4 animate-fade-in hover:bg-white/15 transition-all"
                style={{ animationDelay: `${idx * 30}ms` }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <div className="w-10 h-10 rounded-full bg-vibe-purple/20 flex items-center justify-center">
                      <span className="text-sm font-bold text-vibe-purple">{round.roundNumber}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold">Round {round.roundNumber}</p>
                      <p className="text-sm text-white/60 flex items-center gap-1 mt-0.5">
                        {round.status === 'completed' ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-green-400" />
                            <span>Completed</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-4 h-4 text-yellow-400" />
                            <span>Pending</span>
                          </>
                        )}
                      </p>
                    </div>
                  </div>
                  {round.status === 'pending' && (
                    <button
                      onClick={() => handleCompleteRound(round.id)}
                      className="text-xs px-3 py-1 bg-green-500/20 text-green-400 hover:bg-green-500/30 rounded-full transition-colors"
                    >
                      Mark Done
                    </button>
                  )}
                </div>
              </div>
            ))}
            <button
              onClick={handleAddRound}
              className="w-full glass-card glass-card-hover p-4 flex items-center justify-center gap-2 text-vibe-purple font-medium animate-fade-in hover:bg-vibe-purple/20"
            >
              <Plus className="w-5 h-5" />
              Add Interview Round
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
