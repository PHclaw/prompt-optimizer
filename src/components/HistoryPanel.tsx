import { HistoryItem } from '../lib/types'
import { clearHistory } from '../lib/api'

interface HistoryPanelProps {
  items: HistoryItem[]
  onSelect: (item: HistoryItem) => void
  onClear: () => void
}

const modeLabels: Record<string, string> = {
  specific: '🔍 更具体',
  concise: '✂️ 更简洁',
  'task-oriented': '🎯 任务导向',
  'role-based': '🎭 角色扮演',
  cot: '🧠 思维链',
  custom: '⚡ 自定义',
}

export default function HistoryPanel({ items, onSelect, onClear }: HistoryPanelProps) {
  if (items.length === 0) return null

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-gray-800 dark:text-gray-200">📜 历史记录</h3>
        <button
          onClick={() => {
            clearHistory()
            onClear()
          }}
          className="text-xs text-red-500 hover:text-red-700"
        >
          清空
        </button>
      </div>
      <div className="space-y-2 max-h-60 overflow-y-auto">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item)}
            className="w-full text-left p-3 rounded-lg bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          >
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-medium">
                {modeLabels[item.mode] || item.mode}
              </span>
              <span className="text-xs text-gray-400">
                {new Date(item.timestamp).toLocaleString('zh-CN', {
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
              {item.original.slice(0, 80)}
            </p>
          </button>
        ))}
      </div>
    </div>
  )
}
