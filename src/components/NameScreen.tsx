'use client'
import { useState } from 'react'

export default function NameScreen({ onSubmit }: { onSubmit: (name: string) => void }) {
  const [name, setName] = useState('')

  return (
    <div className="min-h-screen bg-indigo-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-indigo-100 px-6 py-3.5 flex items-center gap-2.5">
        <div className="w-7 h-7 bg-indigo-600 rounded-md flex items-center justify-center shrink-0">
          <span className="text-white text-xs font-bold">IR</span>
        </div>
        <span className="text-sm font-semibold text-indigo-950 tracking-tight">Insights Review</span>
      </header>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold text-indigo-950 mb-1.5">Welcome</h1>
          <p className="text-sm text-indigo-500 mb-6 leading-relaxed">
            Rate each insight on a 1–5 scale. Your input shapes the DRIP Sheet.
          </p>
          <label className="block text-xs font-semibold text-indigo-500 uppercase tracking-widest mb-1.5">
            Your name
          </label>
          <input
            aria-label="Your name"
            className="w-full border border-indigo-200 rounded-lg px-4 py-2.5 text-sm text-indigo-950 placeholder-indigo-300 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 bg-white mb-3"
            placeholder="e.g. Priya"
            value={name}
            onChange={e => setName(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && name.trim() && onSubmit(name.trim())}
            autoFocus
          />
          <button
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg text-sm font-semibold disabled:opacity-40 cursor-pointer transition-colors"
            disabled={!name.trim()}
            onClick={() => onSubmit(name.trim())}
          >
            Start reviewing →
          </button>
        </div>
      </div>
    </div>
  )
}
