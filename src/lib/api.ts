const API_BASE = 'https://api.openai.com/v1'

function getApiKey(): string {
  return localStorage.getItem('po_api_key') || ''
}

export function setApiKey(key: string) {
  localStorage.setItem('po_api_key', key)
}

export function getStoredApiKey(): string {
  return getApiKey()
}

export async function optimizePrompt(
  original: string,
  modeSystemPrompt: string,
  customInstruction?: string
): Promise<string> {
  const apiKey = getApiKey()
  if (!apiKey) throw new Error('API key not set')

  const messages: { role: 'user' | 'system'; content: string }[] = [
    { role: 'system', content: modeSystemPrompt },
  ]

  if (customInstruction) {
    messages.push({ role: 'user', content: `Custom optimization instructions: ${customInstruction}\n\n---\n\nPrompt to optimize:\n${original}` })
  } else {
    messages.push({ role: 'user', content: original })
  }

  const res = await fetch(`${API_BASE}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      messages,
      temperature: 0.7,
      max_tokens: 2048,
    }),
  })

  if (!res.ok) {
    const err = await res.text()
    throw new Error(`API error ${res.status}: ${err}`)
  }

  const data = await res.json()
  return data.choices[0].message.content.trim()
}

// History management
export function getHistory(): import('./types').HistoryItem[] {
  try {
    return JSON.parse(localStorage.getItem('po_history') || '[]')
  } catch {
    return []
  }
}

export function saveToHistory(item: import('./types').HistoryItem) {
  const history = getHistory()
  history.unshift(item)
  if (history.length > 50) history.length = 50
  localStorage.setItem('po_history', JSON.stringify(history))
}

export function clearHistory() {
  localStorage.setItem('po_history', '[]')
}
