export interface Skill {
  id: string
  name: string
  icon: string
  selected: boolean
}

export interface Project {
  id: string
  title: string
  description?: string
  link?: string
  zip?: string
  tags?: string[]
  createdAt: string
}

export function generateId(): string {
  return crypto.randomUUID?.() ?? `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}
