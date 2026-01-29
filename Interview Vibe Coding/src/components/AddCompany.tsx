import React from 'react'
import { ArrowLeft, Plus } from 'lucide-react'

interface AddCompanyProps {
  onBack: () => void
  onSubmit: (data: { name: string; position: string; jd: string; website: string; industry: string }) => void
}

export const AddCompany: React.FC<AddCompanyProps> = ({ onBack, onSubmit }) => {
  const [formData, setFormData] = React.useState({
    name: '',
    position: '',
    jd: '',
    website: '',
    industry: '',
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.name && formData.position) {
      onSubmit(formData)
    }
  }

  return (
    <div className="min-h-screen bg-vibe-gradient p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={onBack}
            className="text-white/60 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-2xl font-bold">New Interview</h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="glass-card p-6 animate-fade-in">
            <label className="block text-sm font-medium mb-2">Company Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Google, Meta, etc."
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:border-vibe-purple"
            />
          </div>

          <div className="glass-card p-6 animate-fade-in">
            <label className="block text-sm font-medium mb-2">Position *</label>
            <input
              type="text"
              value={formData.position}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              placeholder="e.g., Software Engineer, Product Manager"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:border-vibe-purple"
            />
          </div>

          <div className="glass-card p-6 animate-fade-in">
            <label className="block text-sm font-medium mb-2">Industry</label>
            <input
              type="text"
              value={formData.industry}
              onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
              placeholder="e.g., Technology, Finance"
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:border-vibe-purple"
            />
          </div>

          <div className="glass-card p-6 animate-fade-in">
            <label className="block text-sm font-medium mb-2">Company Website</label>
            <input
              type="url"
              value={formData.website}
              onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              placeholder="https://..."
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:border-vibe-purple"
            />
          </div>

          <div className="glass-card p-6 animate-fade-in">
            <label className="block text-sm font-medium mb-2">Job Description</label>
            <textarea
              value={formData.jd}
              onChange={(e) => setFormData({ ...formData, jd: e.target.value })}
              placeholder="Paste the job description here or upload later..."
              rows={6}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/40 focus:outline-none focus:border-vibe-purple"
            />
          </div>

          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={onBack}
              className="flex-1 px-6 py-3 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-vibe-purple text-white rounded-full font-medium hover:bg-vibe-purple/80 transition-colors flex items-center justify-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Create Interview
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
