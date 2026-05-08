import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(req: NextRequest) {
  const name = req.nextUrl.searchParams.get('name')
  if (!name) return NextResponse.json({ ratedIds: [] })

  const { data, error } = await supabase
    .from('ratings')
    .select('insight_id')
    .eq('reviewer_name', name)

  if (error) return NextResponse.json({ ratedIds: [] })

  return NextResponse.json({ ratedIds: (data ?? []).map((r: { insight_id: string }) => r.insight_id) })
}

export async function POST(req: NextRequest) {
  let body: { insightId?: string; reviewerName?: string; rating?: unknown; comment?: string }
  try { body = await req.json() } catch { return NextResponse.json({ error: 'invalid json' }, { status: 400 }) }
  const { insightId, reviewerName, rating, comment } = body
  if (!insightId || !reviewerName || rating === undefined) {
    return NextResponse.json({ error: 'missing fields' }, { status: 400 })
  }
  if (typeof rating !== 'number' || !Number.isInteger(rating) || rating < 1 || rating > 5) {
    return NextResponse.json({ error: 'invalid rating' }, { status: 400 })
  }

  const { error } = await supabase.from('ratings').insert({
    insight_id: insightId,
    reviewer_name: reviewerName,
    rating,
    comment: comment || null,
  })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ ok: true })
}
