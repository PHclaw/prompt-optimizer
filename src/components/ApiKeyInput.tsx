import { useState } from 'react'

interface ApiKeyInputProps {
  onSet: () => void
}

export default function ApiKeyInput({ onSet }: ApiKeyInputProps) {
  const [key, setKey] = useState('')
  const [show, setShow] = useState(false)

  const handleSave = () => {
    localStorage.setItem('po_api_key', key.trim())
    setKey('')
    onSet()
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
        🔑 OpenAI API Key
      </label>
      <div className="flex gap-2">
        <div className="relative flex-1">
          <input
            type={show ? 'text' : 'password'}
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="sk-..."
            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
          <button
            onClick={() => setShow(!show)}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs"
          >
            {show ? '🙈' : '👁️'}
          </button>
        </div>
        <button
          onClick={handleSave}
          disabled={!key.trim()}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Save
        </button>
      </div>
    </div>
  )
}
