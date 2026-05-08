import { describe, it, expect } from 'vitest'
import { INSIGHTS } from '@/data/insights'

describe('INSIGHTS data', () => {
  it('has 6 insights', () => {
    expect(INSIGHTS).toHaveLength(6)
  })

  it('every insight has all required fields non-empty', () => {
    for (const insight of INSIGHTS) {
      expect(insight.id, `${insight.id}.id`).toBeTruthy()
      expect(insight.client, `${insight.id}.client`).toBeTruthy()
      expect(insight.insightType, `${insight.id}.insightType`).toBeTruthy()
      expect(insight.methodology, `${insight.id}.methodology`).toBeTruthy()
      expect(insight.observation, `${insight.id}.observation`).toBeTruthy()
      expect(insight.insight, `${insight.id}.insight`).toBeTruthy()
      expect(insight.premise, `${insight.id}.premise`).toBeTruthy()
    }
  })

  it('all ids are unique', () => {
    const ids = INSIGHTS.map(i => i.id)
    expect(new Set(ids).size).toBe(INSIGHTS.length)
  })
})
