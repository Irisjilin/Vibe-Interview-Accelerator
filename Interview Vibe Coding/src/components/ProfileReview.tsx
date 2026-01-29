import React from 'react'
import { Resume } from '../types'
import { Edit2, Save, X } from 'lucide-react'

interface ProfileReviewProps {
  resume: Resume
  onUpdate: (resume: Resume) => void
  onNext: () => void
}

export const ProfileReview: React.FC<ProfileReviewProps> = ({ resume, onUpdate, onNext }) => {
  const [editing, setEditing] = React.useState(false)
  const [localResume, setLocalResume] = React.useState<Resume>(resume)

  const handleSave = () => {
    onUpdate(localResume)
    setEditing(false)
  }

  return (
    <div className="min-h-screen bg-vibe-gradient p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">Your Profile</h1>
          <p className="text-white/60">Review and edit your resume information</p>
        </div>

        {/* Profile Card */}
        <div className="glass-card p-6 mb-6 animate-fade-in">
          <div className="flex justify-between items-start mb-6">
            <h2 className="text-xl font-semibold">{localResume.name || 'Your Name'}</h2>
            {!editing && (
              <button
                onClick={() => setEditing(true)}
                className="text-vibe-purple hover:text-vibe-pink transition-colors"
              >
                <Edit2 className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="space-y-4">
            {editing ? (
              <>
                <input
                  type="text"
                  placeholder="Name"
                  value={localResume.name}
                  onChange={(e) => setLocalResume({ ...localResume, name: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/40"
                />
                <input
                  type="email"
                  placeholder="Email"
                  value={localResume.email}
                  onChange={(e) => setLocalResume({ ...localResume, email: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/40"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={localResume.phone}
                  onChange={(e) => setLocalResume({ ...localResume, phone: e.target.value })}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/40"
                />
              </>
            ) : (
              <>
                {localResume.email && <p className="text-sm text-white/60">{localResume.email}</p>}
                {localResume.phone && <p className="text-sm text-white/60">{localResume.phone}</p>}
              </>
            )}
          </div>
        </div>

        {/* Education */}
        <div className="glass-card p-6 mb-6 animate-fade-in">
          <h3 className="font-semibold mb-3">Education</h3>
          {editing ? (
            <textarea
              value={localResume.education}
              onChange={(e) => setLocalResume({ ...localResume, education: e.target.value })}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-white/40 h-24"
            />
          ) : (
            <p className="text-white/80">{localResume.education || 'Not provided'}</p>
          )}
        </div>

        {/* Skills */}
        <div className="glass-card p-6 mb-6 animate-fade-in">
          <h3 className="font-semibold mb-3">Skills</h3>
          <div className="flex flex-wrap gap-2">
            {localResume.skills.map((skill, i) => (
              <span key={i} className="px-3 py-1 bg-vibe-purple/20 text-white/80 rounded-full text-sm">
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Actions */}
        {editing && (
          <div className="flex gap-3 mb-6">
            <button
              onClick={handleSave}
              className="flex-1 px-6 py-3 bg-vibe-purple text-white rounded-full font-medium hover:bg-vibe-purple/80 transition-colors flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              Save Changes
            </button>
            <button
              onClick={() => {
                setLocalResume(resume)
                setEditing(false)
              }}
              className="flex-1 px-6 py-3 bg-white/10 text-white rounded-full font-medium hover:bg-white/20 transition-colors flex items-center justify-center gap-2"
            >
              <X className="w-5 h-5" />
              Cancel
            </button>
          </div>
        )}

        {!editing && (
          <button
            onClick={onNext}
            className="w-full px-6 py-3 bg-vibe-purple text-white rounded-full font-medium hover:bg-vibe-purple/80 transition-colors"
          >
            Next: Add Companies
          </button>
        )}
      </div>
    </div>
  )
}
