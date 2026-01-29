import React from 'react'
import { Copy, Bookmark, Clock, Share2, Download } from 'lucide-react'

interface AnswerCardProps {
  questionId: number
  question: string
  englishAnswer: string
  chineseAnswer: string
  onSave?: () => void
  isSaved?: boolean
}

export const AnswerCard: React.FC<AnswerCardProps> = ({
  questionId,
  question,
  englishAnswer,
  chineseAnswer,
  onSave,
  isSaved = false,
}) => {
  const [copied, setCopied] = React.useState(false)
  const [activeLanguage, setActiveLanguage] = React.useState<'en' | 'zh'>('en')
  const [saved, setSaved] = React.useState(isSaved)

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  const handleSave = () => {
    setSaved(true)
    onSave?.()
    // 显示保存成功提示 (可扩展)
  }

  const currentAnswer = activeLanguage === 'en' ? englishAnswer : chineseAnswer
  const wordCount = currentAnswer.split(/\s+/).length

  return (
    <div className="glass-card p-6 animate-slide-in">
      {/* Header with Question */}
      <div className="mb-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold">Q{questionId}: {question}</h3>
          <span className="text-xs px-2 py-1 bg-vibe-purple/20 text-vibe-purple rounded-full">
            Q{questionId}
          </span>
        </div>
        <p className="text-xs text-white/40">{wordCount} words</p>
      </div>

      {/* Language Toggle */}
      <div className="flex gap-2 mb-6 p-1 bg-white/5 rounded-lg w-fit">
        {['en', 'zh'].map((lang) => (
          <button
            key={lang}
            onClick={() => setActiveLanguage(lang as any)}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
              activeLanguage === lang
                ? 'bg-vibe-purple text-white shadow-lg shadow-vibe-purple/20'
                : 'text-white/60 hover:text-white/80'
            }`}
          >
            {lang === 'en' ? 'English' : '中文'}
          </button>
        ))}
      </div>

      {/* Answer Content */}
      <div className="bg-white/5 rounded-xl p-5 mb-6 min-h-48 max-h-[500px] overflow-y-auto border border-white/10">
        <p className="text-white/80 leading-relaxed text-sm font-light">
          {currentAnswer}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-6 p-3 bg-white/5 rounded-lg text-center text-xs">
        <div>
          <p className="text-white/40 mb-1">语言</p>
          <p className="text-white/80 font-semibold">{activeLanguage === 'en' ? 'EN' : 'ZH'}</p>
        </div>
        <div>
          <p className="text-white/40 mb-1">字数</p>
          <p className="text-white/80 font-semibold">{wordCount}</p>
        </div>
        <div>
          <p className="text-white/40 mb-1">状态</p>
          <p className="text-white/80 font-semibold">{saved ? '已保存' : '未保存'}</p>
        </div>
      </div>

      {/* Main Actions */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <button
          onClick={() => handleCopy(currentAnswer)}
          className={`px-4 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
            copied
              ? 'bg-green-500/20 text-green-400 border border-green-500/30'
              : 'bg-vibe-purple/20 text-vibe-purple hover:bg-vibe-purple/30 border border-vibe-purple/30'
          }`}
        >
          <Copy className="w-5 h-5" />
          {copied ? 'Copied!' : 'Copy'}
        </button>
        <button
          onClick={handleSave}
          className={`px-4 py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
            saved
              ? 'bg-vibe-pink/20 text-white border border-vibe-pink/30'
              : 'bg-white/10 text-white/60 hover:bg-white/20 border border-white/20'
          }`}
        >
          <Bookmark className={`w-5 h-5 ${saved ? 'fill-current' : ''}`} />
          {saved ? 'Saved' : 'Save'}
        </button>
      </div>

      {/* Secondary Actions */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <button
          onClick={() => {
            const element = document.createElement('a')
            element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(currentAnswer))
            element.setAttribute('download', `q${questionId}-answer.txt`)
            element.style.display = 'none'
            document.body.appendChild(element)
            element.click()
            document.body.removeChild(element)
          }}
          className="px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-white/60 hover:text-white/80 bg-white/5 hover:bg-white/10"
        >
          <Download className="w-4 h-4" />
          Download
        </button>
        <button
          onClick={() => alert('Share feature coming soon!')}
          className="px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 text-white/60 hover:text-white/80 bg-white/5 hover:bg-white/10"
        >
          <Share2 className="w-4 h-4" />
          Share
        </button>
      </div>

      {/* Info Footer */}
      <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/40">
        <div className="flex items-center gap-1">
          <Clock className="w-4 h-4" />
          <span>Generated just now</span>
        </div>
        <span className="text-white/20">#{questionId}</span>
      </div>
    </div>
  )
}
