export default function RatingSelector({
  value,
  onChange,
}: {
  value: number | null
  onChange: (v: number) => void
}) {
  return (
    <div>
      <p className="text-sm text-gray-500 mb-2">Rate this insight</p>
      <div className="flex gap-2">
        {[1, 2, 3, 4, 5].map(n => (
          <button
            type="button"
            key={n}
            onClick={() => onChange(n)}
            className={`flex-1 py-3 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              value === n
                ? 'bg-gray-900 text-white'
                : 'bg-white border border-gray-200 text-gray-700 hover:border-gray-400'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  )
}
