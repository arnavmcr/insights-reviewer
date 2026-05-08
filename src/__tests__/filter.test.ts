import { describe, it, expect } from 'vitest'
import { getRemainingInsights } from '@/utils/filter'
import type { Insight } from '@/types'

const mock: Insight[] = [
  { id: 'a', client: 'A', insightType: 'Consumer', methodology: 'X', observation: '', insight: '', premise: '' },
  { id: 'b', client: 'B', insightType: 'Cultural', methodology: 'Y', observation: '', insight: '', premise: '' },
  { id: 'c', client: 'C', insightType: 'Consumer', methodology: 'Z', observation: '', insight: '', premise: '' },
]

describe('getRemainingInsights', () => {
  it('returns all insights when none are rated', () => {
    expect(getRemainingInsights(mock, [])).toHaveLength(3)
  })

  it('filters out rated insights', () => {
    const result = getRemainingInsights(mock, ['a', 'c'])
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('b')
  })

  it('returns empty array when all insights are rated', () => {
    expect(getRemainingInsights(mock, ['a', 'b', 'c'])).toHaveLength(0)
  })

  it('ignores unknown rated IDs', () => {
    expect(getRemainingInsights(mock, ['x', 'y'])).toHaveLength(3)
  })
})
