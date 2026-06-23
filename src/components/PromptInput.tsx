import { useState } from 'react'

interface PromptInputProps {
  value: string
  onChange: (v: string) => void
  onOptimize: () => void
  loading: boolean
  customInstruction: string
  onCustomInstructionChange: (v: string) => void
  showCustom: boolean
}

export default function PromptInput({
  value,
  onChange,
  onOptimize,
  loading,
  customInstruction,
  onCustomInstructionChange,
  showCustom,
}: PromptInputProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        📝 输入你的提示词
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="比如：写一篇关于 AI 的文章..."
        rows={6}
        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-y font-mono"
      />

      {showCustom && (
        <div className="mt-3">
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            ⚡ 你的优化要求
          </label>
          <textarea
            value={customInstruction}
            onChange={(e) => onCustomInstructionChange(e.target.value)}
            placeholder="比如：改成英文，加入 Emoji，让语气更热情..."
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-y"
          />
        </div>
      )}

      <button
        onClick={onOptimize}
        disabled={!value.trim() || loading}
        className="mt-3 w-full py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            优化中...
          </>
        ) : (
          '⚡ 开始优化'
        )}
      </button>
    </div>
  )
}
