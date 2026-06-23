import { useState, useEffect, useCallback } from 'react'
import ModeSelector from './components/ModeSelector'
import PromptInput from './components/PromptInput'
import OptimizedResult from './components/OptimizedResult'
import ApiKeyInput from './components/ApiKeyInput'
import HistoryPanel from './components/HistoryPanel'
import { optimizePrompt, saveToHistory, getHistory, getStoredApiKey } from './lib/api'
import { OptimizeMode, HistoryItem, OPTIMIZE_MODES } from './lib/types'

export default function App() {
  const [mode, setMode] = useState<OptimizeMode>('specific')
  const [prompt, setPrompt] = useState('')
  const [customInstruction, setCustomInstruction] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [history, setHistory] = useState<HistoryItem[]>([])
  const [hasKey, setHasKey] = useState(!!getStoredApiKey())

  useEffect(() => {
    setHistory(getHistory())
  }, [])

  const handleOptimize = useCallback(async () => {
    if (!prompt.trim()) return
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const modeConfig = OPTIMIZE_MODES.find((m) => m.id === mode)!
      const optimized = await optimizePrompt(
        prompt,
        modeConfig.systemPrompt,
        mode === 'custom' ? customInstruction : undefined
      )
      setResult(optimized)

      const item: HistoryItem = {
        id: Date.now().toString(),
        original: prompt,
        optimized,
        mode,
        timestamp: Date.now(),
        model: 'gpt-4o-mini',
      }
      saveToHistory(item)
      setHistory(getHistory())
    } catch (err: any) {
      setError(err.message || 'Optimization failed')
    } finally {
      setLoading(false)
    }
  }, [prompt, mode, customInstruction])

  const handleHistorySelect = (item: HistoryItem) => {
    setPrompt(item.original)
    setMode(item.mode)
    setResult(item.optimized)
    setError(null)
  }

  const handleReset = () => {
    setResult(null)
    setError(null)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-indigo-50 to-purple-50 dark:from-gray-950 dark:via-indigo-950/50 dark:to-purple-950/50">
      {/* Header */}
      <header className="border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              ⚡ PromptOptimizer
            </h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              AI 提示词优化工具
            </p>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="https://github.com/PHclaw/prompt-optimizer"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* API Key */}
        {!hasKey && (
          <div className="mb-4">
            <ApiKeyInput onSet={() => setHasKey(true)} />
          </div>
        )}

        {/* Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Left: Main controls */}
          <div className="lg:col-span-2 space-y-4">
            {/* Mode Selection */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
              <h2 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                🎯 优化模式
              </h2>
              <ModeSelector selected={mode} onSelect={setMode} />
            </div>

            {/* Input */}
            <PromptInput
              value={prompt}
              onChange={setPrompt}
              onOptimize={handleOptimize}
              loading={loading}
              customInstruction={customInstruction}
              onCustomInstructionChange={setCustomInstruction}
              showCustom={mode === 'custom'}
            />

            {/* Result */}
            {error && (
              <div className="bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-xl p-4 text-sm text-red-700 dark:text-red-300">
                ❌ {error}
              </div>
            )}
            {result && (
              <OptimizedResult
                original={prompt}
                optimized={result}
                onReset={handleReset}
              />
            )}
          </div>

          {/* Right: History */}
          <div className="space-y-4">
            <HistoryPanel
              items={history}
              onSelect={handleHistorySelect}
              onClear={() => setHistory([])}
            />

            {/* Tips */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
              <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                💡 提示
              </h3>
              <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-1.5">
                <li>• 先选优化模式，再输入提示词</li>
                <li>• "自由定制"可输入任意优化要求</li>
                <li>• 结果支持 diff / 对比 / 只看结果</li>
                <li>• 历史记录保存最近 50 条</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
