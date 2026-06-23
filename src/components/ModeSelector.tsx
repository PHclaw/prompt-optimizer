import { OptimizeMode, OptimizeOption, OPTIMIZE_MODES } from '../lib/types'

interface ModeSelectorProps {
  selected: OptimizeMode
  onSelect: (mode: OptimizeMode) => void
}

export default function ModeSelector({ selected, onSelect }: ModeSelectorProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
      {OPTIMIZE_MODES.map((mode) => (
        <button
          key={mode.id}
          onClick={() => onSelect(mode.id)}
          className={`text-left p-3 rounded-xl border-2 transition-all ${
            selected === mode.id
              ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/30 shadow-sm'
              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
          }`}
        >
          <div className="text-xl mb-1">{mode.emoji}</div>
          <div className="font-medium text-sm">{mode.label}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            {mode.description}
          </div>
        </button>
      ))}
    </div>
  )
}
