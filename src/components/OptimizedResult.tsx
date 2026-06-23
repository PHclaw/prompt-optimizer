import { useMemo, useState } from 'react'

interface OptimizedResultProps {
  original: string
  optimized: string
  onReset: () => void
}

function computeDiff(original: string, optimized: string) {
  const origLines = original.split('\n')
  const optLines = optimized.split('\n')
  const lcs: number[][] = Array.from({ length: origLines.length + 1 }, () =>
    Array(optLines.length + 1).fill(0)
  )

  for (let i = 1; i <= origLines.length; i++) {
    for (let j = 1; j <= optLines.length; j++) {
      if (origLines[i - 1] === optLines[j - 1]) {
        lcs[i][j] = lcs[i - 1][j - 1] + 1
      } else {
        lcs[i][j] = Math.max(lcs[i - 1][j], lcs[i][j - 1])
      }
    }
  }

  const changes: { type: 'same' | 'removed' | 'added'; text: string }[] = []
  let i = origLines.length
  let j = optLines.length

  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && origLines[i - 1] === optLines[j - 1]) {
      changes.unshift({ type: 'same', text: origLines[i - 1] })
      i--
      j--
    } else if (j > 0 && (i === 0 || lcs[i][j - 1] >= lcs[i - 1][j])) {
      changes.unshift({ type: 'added', text: optLines[j - 1] })
      j--
    } else {
      changes.unshift({ type: 'removed', text: origLines[i - 1] })
      i--
    }
  }

  return changes
}

function DiffView({ changes }: { changes: ReturnType<typeof computeDiff> }) {
  return (
    <div className="font-mono text-sm border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
      {changes.map((c, i) => (
        <div
          key={i}
          className={`px-3 py-1 whitespace-pre-wrap ${
            c.type === 'added'
              ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200'
              : c.type === 'removed'
              ? 'bg-red-100 dark:bg-red-900/30 text-red-800 dark:text-red-200 line-through'
              : ''
          }`}
        >
          <span className="mr-2 select-none">
            {c.type === 'added' ? '+' : c.type === 'removed' ? '-' : ' '}
          </span>
          {c.text || ' '}
        </div>
      ))}
    </div>
  )
}

export default function OptimizedResult({ original, optimized, onReset }: OptimizedResultProps) {
  const [view, setView] = useState<'side-by-side' | 'diff' | 'optimized'>('diff')
  const changes = useMemo(() => computeDiff(original, optimized), [original, optimized])

  const handleCopy = () => {
    navigator.clipboard.writeText(optimized)
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-800 dark:text-gray-200">✨ 优化结果</h3>
        <div className="flex gap-2">
          <div className="flex bg-gray-100 dark:bg-gray-700 rounded-lg p-0.5">
            {(['optimized', 'diff', 'side-by-side'] as const).map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`px-2 py-1 text-xs rounded-md transition-colors ${
                  view === v
                    ? 'bg-white dark:bg-gray-600 shadow-sm font-medium'
                    : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
              >
                {v === 'optimized' ? '结果' : v === 'diff' ? 'diff' : '对比'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      {view === 'optimized' && (
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 font-mono text-sm whitespace-pre-wrap">
          {optimized}
        </div>
      )}
      {view === 'diff' && <DiffView changes={changes} />}
      {view === 'side-by-side' && (
        <div className="grid grid-cols-2 gap-2">
          <div>
            <div className="text-xs text-gray-500 mb-1">原始</div>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-3 font-mono text-sm whitespace-pre-wrap max-h-96 overflow-y-auto">
              {original}
            </div>
          </div>
          <div>
            <div className="text-xs text-gray-500 mb-1">优化后</div>
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-3 font-mono text-sm whitespace-pre-wrap max-h-96 overflow-y-auto">
              {optimized}
            </div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 mt-3">
        <button
          onClick={handleCopy}
          className="px-4 py-2 bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 rounded-lg text-sm font-medium hover:bg-indigo-200 dark:hover:bg-indigo-900/60 transition-colors"
        >
          📋 复制
        </button>
        <button
          onClick={onReset}
          className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
          🔄 再来一次
        </button>
      </div>
    </div>
  )
}
