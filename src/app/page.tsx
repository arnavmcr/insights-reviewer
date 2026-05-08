'use client'

import { useEffect, useState } from 'react'
import { INSIGHTS } from '@/data/insights'
import { getRemainingInsights } from '@/utils/filter'
import NameScreen from '@/components/NameScreen'
import InsightCard from '@/components/InsightCard'
import RatingSelector from '@/components/RatingSelector'
import DoneScreen from '@/components/DoneScreen'

export default function Page() {
  const [reviewerName, setReviewerName] = useState<string | null>(null)
  const [ratedIds, setRatedIds] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [rating, setRating] = useState<number | null>(null)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  useEffect(() => {
    const name = localStorage.getItem('reviewer_name')
    if (name) {
      setReviewerName(name)
      fetchRatedIds(name)
    } else {
      setLoading(false)
    }
  }, [])

  async function fetchRatedIds(name: string) {
    try {
      const res = await fetch(`/api/rate?name=${encodeURIComponent(name)}`)
      const data = await res.json()
      setRatedIds(data.ratedIds ?? [])
    } catch {
      // on error, show all insights (safe fallback)
    } finally {
      setLoading(false)
    }
  }

  function handleNameSubmit(name: string) {
    localStorage.setItem('reviewer_name', name)
    setReviewerName(name)
    setLoading(true)
    fetchRatedIds(name)
  }

  async function handleSubmit() {
    if (!rating || !reviewerName) return
    const current = getRemainingInsights(INSIGHTS, ratedIds)[0]
    if (!current) return

    setSubmitting(true)
    setSubmitError(null)

    try {
      const res = await fetch('/api/rate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          insightId: current.id,
          reviewerName,
          rating,
          comment,
        }),
      })

      if (!res.ok) {
        setSubmitError('Failed to save. Please try again.')
        return
      }

      setRatedIds(prev => [...prev, current.id])
      setRating(null)
      setComment('')
    } catch {
      setSubmitError('Network error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return null

  if (!reviewerName) return <NameScreen onSubmit={handleNameSubmit} />

  const remaining = getRemainingInsights(INSIGHTS, ratedIds)
  const current = remaining[0]

  if (!current) return <DoneScreen />

  const progressNum = INSIGHTS.length - remaining.length + 1

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <p className="text-sm text-gray-400 mb-4 text-right">
          {progressNum} / {INSIGHTS.length}
        </p>
        <InsightCard insight={current} />
        <div className="mt-6">
          <RatingSelector value={rating} onChange={setRating} />
        </div>
        <textarea
          className="mt-4 w-full border border-gray-200 rounded-lg p-3 text-sm text-gray-700 resize-none focus:outline-none focus:ring-2 focus:ring-gray-300 bg-white"
          rows={3}
          placeholder="Add a note... (optional)"
          value={comment}
          onChange={e => setComment(e.target.value)}
        />
        {submitError && (
          <p className="mt-2 text-sm text-red-500">{submitError}</p>
        )}
        <button
          className="mt-4 w-full bg-gray-900 text-white py-3 rounded-lg text-sm font-medium disabled:opacity-40 cursor-pointer"
          disabled={!rating || submitting}
          onClick={handleSubmit}
        >
          {submitting ? 'Saving...' : 'Submit & next'}
        </button>
      </div>
    </main>
  )
}
