import type { Insight } from '@/types'

export function getRemainingInsights(insights: Insight[], ratedIds: string[]): Insight[] {
  const rated = new Set(ratedIds)
  return insights.filter(i => !rated.has(i.id))
}
