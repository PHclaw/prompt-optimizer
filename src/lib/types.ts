export type OptimizeMode = 'specific' | 'concise' | 'task-oriented' | 'role-based' | 'cot' | 'custom'

export interface OptimizeOption {
  id: OptimizeMode
  label: string
  emoji: string
  description: string
  systemPrompt: string
}

export interface HistoryItem {
  id: string
  original: string
  optimized: string
  mode: OptimizeMode
  timestamp: number
  model: string
}

export const OPTIMIZE_MODES: OptimizeOption[] = [
  {
    id: 'specific',
    label: '更具体',
    emoji: '🔍',
    description: '补充细节、约束条件和示例',
    systemPrompt: `You are a prompt optimization expert. Rewrite the user's prompt to make it MORE SPECIFIC. Add concrete details, constraints, edge cases, examples, and expected output format. Make it production-ready. Return ONLY the optimized prompt, no explanation.`,
  },
  {
    id: 'concise',
    label: '更简洁',
    emoji: '✂️',
    description: '去芜存菁，保留核心指令',
    systemPrompt: `You are a prompt optimization expert. Rewrite the user's prompt to make it MORE CONCISE. Remove fluff, redundant phrasing, and unnecessary context. Keep only the essential instructions. Must be direct and to the point. Return ONLY the optimized prompt, no explanation.`,
  },
  {
    id: 'task-oriented',
    label: '任务导向',
    emoji: '🎯',
    description: '聚焦输出格式和最终目标',
    systemPrompt: `You are a prompt optimization expert. Rewrite the user's prompt to be TASK-ORIENTED. Focus on: precise output format, step-by-step instructions, success criteria, and what to avoid. Be explicit about what the final output should look like. Return ONLY the optimized prompt, no explanation.`,
  },
  {
    id: 'role-based',
    label: '角色扮演',
    emoji: '🎭',
    description: '添加角色和场景上下文',
    systemPrompt: `You are a prompt optimization expert. Rewrite the user's prompt to include a ROLE and CONTEXT. Add: who the AI should act as, who it's speaking to, the scenario/environment, tone guidelines, and expertise level. Return ONLY the optimized prompt, no explanation.`,
  },
  {
    id: 'cot',
    label: '思维链',
    emoji: '🧠',
    description: '引导 AI 逐步推理再回答',
    systemPrompt: `You are a prompt optimization expert. Rewrite the user's prompt to use CHAIN-OF-THOUGHT reasoning. Add instructions for step-by-step thinking before arriving at the final answer. Include: break down the problem, show reasoning at each step, then synthesize final answer. Return ONLY the optimized prompt, no explanation.`,
  },
  {
    id: 'custom',
    label: '自由定制',
    emoji: '⚡',
    description: '输入你自己的优化要求',
    systemPrompt: `You are a prompt optimization expert. Apply the user's custom optimization instructions to their prompt. Return ONLY the optimized prompt, no explanation.`,
  },
]
