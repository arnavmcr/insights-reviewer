'use client'
import { useState } from 'react'

export default function NameScreen({ onSubmit }: { onSubmit: (name: string) => void }) {
  const [name, setName] = useState('')

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        <h1 className="text-xl font-semibold text-gray-900 mb-1">Insights Review</h1>
        <p className="text-sm text-gray-500 mb-6">Rate each insight from 1–5.</p>
        <input
          aria-label="Your name"
          className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300 bg-white"
          placeholder="Your name"
          value={name}
          onChange={e => setName(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && name.trim() && onSubmit(name.trim())}
          autoFocus
        />
        <button
          className="mt-3 w-full bg-gray-900 text-white py-3 rounded-lg text-sm font-medium disabled:opacity-40 cursor-pointer"
          disabled={!name.trim()}
          onClick={() => onSubmit(name.trim())}
        >
          Start reviewing
        </button>
      </div>
    </div>
  )
}
