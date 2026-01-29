import React from 'react'
import { CompanyFolder } from '../types'
import { Plus, ChevronRight, Trash2, Folder } from 'lucide-react'
import { formatDate } from '../utils/helpers'

interface CompanyListProps {
  companies: CompanyFolder[]
  onAddCompany: () => void
  onSelectCompany: (company: CompanyFolder) => void
  onDeleteCompany: (id: string) => void
}

export const CompanyList: React.FC<CompanyListProps> = ({
  companies,
  onAddCompany,
  onSelectCompany,
  onDeleteCompany,
}) => {
  return (
    <div className="min-h-screen bg-vibe-gradient p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-2">Interview Folders</h1>
          <p className="text-white/60">Organize companies and track interviews</p>
        </div>

        {/* Add Company Button */}
        <button
          onClick={onAddCompany}
          className="w-full glass-card glass-card-hover p-6 mb-6 flex items-center justify-between animate-fade-in border-2 border-dashed border-vibe-pink/30"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-vibe-purple/20 flex items-center justify-center">
              <Plus className="w-6 h-6 text-vibe-purple" />
            </div>
            <div className="text-left">
              <p className="font-semibold">Add New Company</p>
              <p className="text-sm text-white/60">Start preparing for a new interview</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-white/40" />
        </button>

        {/* Companies List */}
        <div className="space-y-3">
          {companies.length === 0 ? (
            <div className="glass-card p-8 text-center animate-fade-in">
              <Folder className="w-12 h-12 text-white/40 mx-auto mb-4" />
              <p className="text-white/60">No companies yet. Add one to get started!</p>
            </div>
          ) : (
            companies.map((company, idx) => (
              <div
                key={company.id}
                className="glass-card glass-card-hover p-4 flex items-center justify-between cursor-pointer animate-fade-in"
                style={{ animationDelay: `${idx * 50}ms` }}
                onClick={() => onSelectCompany(company)}
              >
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-10 h-10 rounded-lg bg-vibe-purple/20 flex items-center justify-center">
                    <Folder className="w-5 h-5 text-vibe-purple" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{company.name}</p>
                    <p className="text-sm text-white/60 truncate">{company.position}</p>
                    <p className="text-xs text-white/40 mt-1">{formatDate(new Date(company.createdAt))}</p>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    onDeleteCompany(company.id)
                  }}
                  className="text-white/40 hover:text-white/80 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
