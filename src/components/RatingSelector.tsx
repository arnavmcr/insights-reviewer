const LABELS: Record<number, string> = {
  1: 'Weak',
  2: 'Fair',
  3: 'Good',
  4: 'Strong',
  5: 'Excellent',
}

export default function RatingSelector({
  value,
  onChange,
}: {
  value: number | null
  onChange: (v: number) => void
}) {
  return (
    <div>
      <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wider mb-2">Rate this insight</p>
      <div className="flex gap-1.5">
        {[1, 2, 3, 4, 5].map(n => (
          <button
            type="button"
            key={n}
            aria-pressed={value === n}
            onClick={() => onChange(n)}
            className={`flex-1 py-2 rounded-lg text-center transition-colors cursor-pointer ${
              value === n
                ? 'bg-indigo-600 border border-indigo-600 text-white'
                : 'border border-indigo-200 text-indigo-700 hover:border-indigo-400 bg-white'
            }`}
          >
            <div className="text-sm font-semibold leading-none">{n}</div>
            <div className={`text-[9px] mt-1 leading-none ${value === n ? 'text-indigo-200' : 'text-indigo-400'}`}>
              {LABELS[n]}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}
