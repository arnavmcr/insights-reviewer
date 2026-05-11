import type { Insight } from '@/types'

function SecondaryField({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-xs text-indigo-700 leading-relaxed">{text}</p>
    </div>
  )
}

export default function InsightCard({ insight }: { insight: Insight }) {
  return (
    <div className="bg-white border border-indigo-100 rounded-2xl p-5">
      {/* Card header: client + badges */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-0.5">Client</p>
          <p className="text-sm font-bold text-indigo-950">{insight.client}</p>
        </div>
        <div className="flex gap-1.5 flex-wrap justify-end">
          <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
            {insight.insightType}
          </span>
          <span className="text-xs font-medium text-violet-600 bg-violet-50 px-2.5 py-0.5 rounded-full">
            {insight.methodology}
          </span>
        </div>
      </div>

      <div className="border-t border-indigo-50 mb-4" />

      <div className="space-y-4">
        <SecondaryField label="Observation" text={insight.observation} />

        {/* Insight — hero treatment */}
        <div className="bg-indigo-50 border-l-[3px] border-indigo-600 rounded-r-lg px-4 py-3">
          <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1.5">Insight</p>
          <p className="text-sm font-semibold text-indigo-950 leading-snug break-words">{insight.insight}</p>
        </div>

        <SecondaryField label="Premise" text={insight.premise} />
      </div>
    </div>
  )
}
