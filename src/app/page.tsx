'use client'

import { useEffect, useState } from 'react'
import { INSIGHTS } from '@/data/insights'
import { getRemainingInsights } from '@/utils/filter'
import NameScreen from '@/components/NameScreen'
import InsightCard from '@/components/InsightCard'
import RatingSelector from '@/components/RatingSelector'
import DoneScreen from '@/components/DoneScreen'

function Header({ reviewerName }: { reviewerName?: string }) {
  return (
    <header className="bg-white border-b border-indigo-100 px-6 py-3.5 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-2.5">
        <div className="w-7 h-7 bg-indigo-600 rounded-md flex items-center justify-center shrink-0">
          <span className="text-white text-xs font-bold">IR</span>
        </div>
        <span className="text-sm font-semibold text-indigo-950 tracking-tight">Insights Review</span>
      </div>
      {reviewerName && (
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-indigo-600">{reviewerName[0].toUpperCase()}</span>
          </div>
          <span className="text-xs text-indigo-500">{reviewerName}</span>
        </div>
      )}
    </header>
  )
}

export default function Page() {
  const [reviewerName, setReviewerName] = useState<string | null>(null)
  const [ratedIds, setRatedIds] = useState<string[]>([])
  const [ratings, setRatings] = useState<Record<string, number>>({})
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
      setRatings(prev => ({ ...prev, [current.id]: rating }))
      setRating(null)
      setComment('')
    } catch {
      setSubmitError('Network error. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  // Loading spinner
  if (loading) {
    return (
      <div className="min-h-screen bg-indigo-50 flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    )
  }

  if (!reviewerName) return <NameScreen onSubmit={handleNameSubmit} />

  const remaining = getRemainingInsights(INSIGHTS, ratedIds)
  const current = remaining[0]

  // Done screen
  if (!current) {
    const ratingValues = Object.values(ratings)
    const avgRating =
      ratingValues.length > 0
        ? Math.round((ratingValues.reduce((a, b) => a + b, 0) / ratingValues.length) * 10) / 10
        : null
    return (
      <DoneScreen
        reviewerName={reviewerName}
        totalRated={ratedIds.length}
        avgRating={avgRating}
      />
    )
  }

  const progressNum = INSIGHTS.length - remaining.length + 1
  const progressPct = Math.round(((progressNum - 1) / INSIGHTS.length) * 100)

  return (
    <div className="min-h-screen bg-indigo-50 flex flex-col">
      <Header reviewerName={reviewerName} />

      <main className="flex-1 flex flex-col items-center px-4 py-6">
        <div className="w-full max-w-2xl">
          {/* Progress */}
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-xs font-medium text-indigo-500">
              {progressNum} of {INSIGHTS.length} insights
            </span>
            <span className="text-xs text-indigo-300">{progressPct}%</span>
          </div>
          <div className="h-1 w-full bg-indigo-100 rounded-full mb-5">
            <div
              className="h-1 bg-indigo-600 rounded-full transition-[width] duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          <InsightCard insight={current} />

          <div className="mt-5">
            <RatingSelector value={rating} onChange={setRating} />
          </div>

          <textarea
            className="mt-4 w-full border border-indigo-100 rounded-lg p-3 text-sm text-indigo-700 placeholder-indigo-300 resize-none focus:outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 bg-white"
            rows={3}
            placeholder="Add a note... (optional)"
            value={comment}
            onChange={e => setComment(e.target.value)}
          />

          {submitError && (
            <p className="mt-2 text-sm text-red-500">{submitError}</p>
          )}

          <button
            className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg text-sm font-semibold disabled:opacity-40 cursor-pointer transition-colors"
            disabled={!rating || submitting}
            onClick={handleSubmit}
          >
            {submitting ? 'Saving...' : 'Submit & next →'}
          </button>
        </div>
      </main>
    </div>
  )
}
