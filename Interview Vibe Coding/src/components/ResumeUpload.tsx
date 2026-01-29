import React from 'react'
import { Upload, CheckCircle2, ArrowRight, Zap } from 'lucide-react'

interface ResumeUploadProps {
  onFileSelect: (file: File) => void
  isLoading?: boolean
}

export const ResumeUpload: React.FC<ResumeUploadProps> = ({ onFileSelect, isLoading = false }) => {
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) onFileSelect(file)
  }

  return (
    <div className="min-h-screen bg-vibe-gradient flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-md">
        {/* Animated Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-vibe-purple/10 via-transparent to-vibe-pink/10 rounded-3xl blur-3xl -z-10"></div>

        {/* Welcome Section */}
        <div className="mb-8 text-center animate-fade-in">
          <div className="inline-block p-3 bg-vibe-purple/20 rounded-full mb-4">
            <Zap className="w-6 h-6 text-vibe-purple" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold mb-2 bg-gradient-to-r from-vibe-pink to-vibe-purple bg-clip-text text-transparent">
            Welcome to VIBE
          </h1>
          <p className="text-white/60 text-sm sm:text-base">AI-powered interview answer generation</p>
        </div>

        {/* Upload Section */}
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="glass-card glass-card-hover p-6 sm:p-8 border-2 border-dashed border-vibe-pink/30 cursor-pointer text-center mb-6 animate-fade-in hover:border-vibe-pink/50 transition-all"
          style={{ animationDelay: '100ms' }}
        >
          {isLoading ? (
            <div className="space-y-3">
              <div className="inline-block">
                <div className="w-12 h-12 rounded-full border-2 border-vibe-purple/30 border-t-vibe-purple animate-spin"></div>
              </div>
              <p className="text-white font-medium">Processing your resume...</p>
              <p className="text-white/40 text-sm">This may take a moment</p>
            </div>
          ) : (
            <>
              <Upload className="w-10 sm:w-12 h-10 sm:h-12 text-vibe-purple mx-auto mb-3 sm:mb-4 animate-bounce" />
              <h2 className="text-lg sm:text-xl font-semibold mb-2">Upload Your Resume</h2>
              <p className="text-sm text-white/60 mb-4">
                PDF, DOCX, or TXT format
              </p>
              <input
                type="file"
                accept=".pdf,.docx,.txt"
                onChange={(e) => e.target.files && onFileSelect(e.target.files[0])}
                disabled={isLoading}
                className="hidden"
                id="resume-upload"
              />
              <label
                htmlFor="resume-upload"
                className="inline-block px-6 sm:px-8 py-2 sm:py-3 bg-vibe-purple text-white rounded-full text-sm font-medium cursor-pointer hover:bg-vibe-purple/80 transition-all hover:shadow-lg hover:shadow-vibe-purple/30 disabled:opacity-50"
              >
                Click to upload
              </label>
            </>
          )}
        </div>

        {/* Features Section */}
        <div className="space-y-3 mb-6">
          {[
            { icon: CheckCircle2, text: 'Parse your resume automatically', delay: '200ms' },
            { icon: ArrowRight, text: 'Create company folders', delay: '300ms' },
            { icon: CheckCircle2, text: 'Generate AI answers', delay: '400ms' },
          ].map(({ icon: Icon, text, delay }, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors animate-fade-in"
              style={{ animationDelay: delay }}
            >
              <div className="w-5 h-5 rounded-full bg-vibe-purple/20 flex items-center justify-center flex-shrink-0">
                <Icon className="w-3 h-3 text-vibe-purple" />
              </div>
              <span className="text-sm text-white/80">{text}</span>
            </div>
          ))}
        </div>

        {/* Footer Hint */}
        <div className="text-center text-xs text-white/40 p-4 rounded-lg bg-white/5 border border-white/10 animate-fade-in" style={{ animationDelay: '500ms' }}>
          💡 Your data is saved locally. No account needed.
        </div>
      </div>
    </div>
  )
}
