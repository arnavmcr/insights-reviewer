export default function DoneScreen({
  reviewerName,
  totalRated,
  avgRating,
}: {
  reviewerName: string
  totalRated: number
  avgRating: number | null
}) {
  return (
    <div className="min-h-screen bg-indigo-50 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-indigo-100 px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-indigo-600 rounded-md flex items-center justify-center shrink-0">
            <span className="text-white text-xs font-bold">IR</span>
          </div>
          <span className="text-sm font-semibold text-indigo-950 tracking-tight">Insights Review</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-indigo-100 rounded-full flex items-center justify-center">
            <span className="text-xs font-bold text-indigo-600">{reviewerName[0].toUpperCase()}</span>
          </div>
          <span className="text-xs text-indigo-500">{reviewerName}</span>
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-sm text-center">
          {/* Checkmark icon */}
          <div className="w-14 h-14 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-5">
            <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center">
              <span className="text-white text-lg font-bold">✓</span>
            </div>
          </div>

          <h1 className="text-xl font-bold text-indigo-950 mb-2">All done, {reviewerName}</h1>
          <p className="text-sm text-indigo-500 mb-6 leading-relaxed">
            You've rated all {totalRated} insights. Your responses have been saved.
          </p>

          {/* Stats */}
          <div className="flex gap-3">
            <div className="flex-1 bg-white border border-indigo-100 rounded-xl p-4">
              <div className="text-2xl font-bold text-indigo-600">{totalRated}</div>
              <div className="text-xs text-indigo-300 uppercase tracking-wider mt-1">Insights rated</div>
            </div>
            <div className="flex-1 bg-white border border-indigo-100 rounded-xl p-4">
              <div className="text-2xl font-bold text-indigo-600">
                {avgRating !== null ? avgRating.toFixed(1) : '—'}
              </div>
              <div className="text-xs text-indigo-300 uppercase tracking-wider mt-1">Avg. rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
