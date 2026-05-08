import type { Insight } from '@/types'

function Field({ label, text, emphasized }: { label: string; text: string; emphasized?: boolean }) {
  return (
    <div>
      <p className="text-xs font-medium text-gray-400 uppercase tracking-wide mb-1">{label}</p>
      <p className={`text-sm leading-relaxed ${emphasized ? 'text-gray-900 font-medium' : 'text-gray-600'}`}>
        {text}
      </p>
    </div>
  )
}

export default function InsightCard({ insight }: { insight: Insight }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-4">
        <span className="font-semibold text-gray-900">{insight.client}</span>
        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
          {insight.insightType}
        </span>
      </div>
      <div className="mb-4">
        <span className="text-xs text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full">
          {insight.methodology}
        </span>
      </div>
      <div className="space-y-4">
        <Field label="Observation" text={insight.observation} />
        <Field label="Insight" text={insight.insight} emphasized />
        <Field label="Premise" text={insight.premise} />
      </div>
    </div>
  )
}
