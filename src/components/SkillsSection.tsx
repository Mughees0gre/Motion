import { useState, useCallback, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Plus, X } from 'lucide-react'
import type { Skill } from '../types'

interface SkillsSectionProps {
  skills: Skill[]
  onToggle: (id: string) => void
  onAdd: (skill: { name: string; icon: string }) => void
  skillProjectCounts: Record<string, number>
}

const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.15,
    },
  },
}

const skillVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.35, ease: 'easeOut' as const } },
}

const emojis = [
  '⚛️', '🔷', '🟨', '💚', '🎨', '🔀', '💻', '🖌️', '📦', '🎭', '🎯',
  '🐍', '🐘', '☕', '🦀', '🔧', '⚡', '🔥', '🧩', '📊', '🗄️', '☁️',
  '📱', '🌐', '🤖', '🧠', '🎮', '📡', '⚙️', '🧪',
]

export default function SkillsSection({ skills, onToggle, onAdd, skillProjectCounts }: SkillsSectionProps) {
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [newName, setNewName] = useState('')
  const [newIcon, setNewIcon] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const selectedCount = skills.filter((s) => s.selected).length

  // Reset and focus when modal opens
  useEffect(() => {
    if (addModalOpen) {
      setNewName('')
      setNewIcon('⚛️')
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [addModalOpen])

  // Handle Escape key globally when modal is open
  useEffect(() => {
    if (!addModalOpen) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setAddModalOpen(false)
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [addModalOpen])

  const handleAdd = useCallback(() => {
    const trimmed = newName.trim()
    if (!trimmed) return
    if (!newIcon) return
    onAdd({ name: trimmed, icon: newIcon })
    setAddModalOpen(false)
  }, [newName, newIcon, onAdd])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'Escape') setAddModalOpen(false)
      if (e.key === 'Enter' && newName.trim()) handleAdd()
    },
    [handleAdd, newName],
  )

  return (
    <>
      <motion.section
        className="bg-[#f0f0ee] dark:bg-[#0f0f11] px-6 sm:px-12 md:px-20 lg:px-28 py-16 sm:py-20 lg:py-28 transition-colors duration-300"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.5, ease: 'easeOut' as const }}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            className="flex items-center justify-between mb-8"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' as const }}
          >
            <div>
              <h2 className="text-[1.75rem] sm:text-[2rem] font-medium text-gray-900 dark:text-gray-100 tracking-tight">
                Skills &amp; Tools
              </h2>
              <p className="text-[13px] text-gray-400 dark:text-gray-500 mt-1">
                {selectedCount} of {skills.length} selected
              </p>
            </div>
          </motion.div>

          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-50px' }}
          >
            {skills.map((skill) => {
              const count = skillProjectCounts[skill.name.toLowerCase()] ?? 0
              return (
                <motion.button
                  key={skill.id}
                  type="button"
                  variants={skillVariants}
                  onClick={() => onToggle(skill.id)}
                  className={`relative flex flex-col items-center gap-2 py-5 px-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                    skill.selected
                      ? 'bg-white dark:bg-[#18181b] border-blue-300 dark:border-blue-500/60 shadow-sm dark:shadow-black/20'
                      : 'bg-white/50 dark:bg-[#18181b]/40 border-gray-200/60 dark:border-gray-700/30 opacity-50 hover:opacity-80'
                  } hover:shadow-md dark:hover:shadow-black/30`}
                >
                  {count > 0 && (
                    <span className="absolute top-1.5 right-1.5 text-[10px] font-medium text-gray-400 dark:text-gray-500 bg-gray-100 dark:bg-gray-800 rounded-full px-1.5 py-0.5 leading-none">
                      {count}
                    </span>
                  )}
                  <span className="text-2xl leading-none">{skill.icon}</span>
                  <span className="text-[12px] font-medium text-gray-600 dark:text-gray-400 text-center leading-tight">
                    {skill.name}
                  </span>
                </motion.button>
              )
            })}
          </motion.div>

          <motion.div
            className="flex justify-center mt-10"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.3 }}
          >
            <button
              type="button"
              onClick={() => setAddModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-500 text-white rounded-full font-medium text-[13px] hover:bg-blue-600 transition-colors"
            >
              <Plus size={16} />
              Add Skill
            </button>
          </motion.div>
        </div>
      </motion.section>

      {/* Add Skill Modal */}
      {addModalOpen && (
        <div
          className="bg-black/50 fixed inset-0 z-50 flex items-center justify-center"
          onClick={(e) => {
            if (e.target === e.currentTarget) setAddModalOpen(false)
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Add a skill"
            className="bg-white dark:bg-[#18181b] rounded-lg shadow-xl dark:shadow-black/60 max-w-sm w-full mx-4 p-6 max-h-[90vh] overflow-y-auto"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2, ease: 'easeOut' as const }}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-[1.125rem] font-medium text-gray-900 dark:text-gray-100">
                Add Skill
              </h3>
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                aria-label="Close"
              >
                <X size={18} />
              </button>
            </div>

            <label className="block text-[13px] font-medium text-gray-600 dark:text-gray-400 mb-1.5">
              Skill Name
            </label>
            <input
              ref={inputRef}
              type="text"
              placeholder="e.g. Python, Docker, AWS"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full border border-gray-300 dark:border-gray-600 rounded px-4 py-2 mb-5 focus:outline-none focus:border-blue-500 text-[14px] text-gray-900 dark:text-gray-100 dark:bg-[#1c1c1f] placeholder-gray-400 dark:placeholder-gray-500"
            />

            <label className="block text-[13px] font-medium text-gray-600 dark:text-gray-400 mb-1.5">
              Choose an Icon
            </label>
            <div className="flex flex-wrap gap-2 mb-5 max-h-32 overflow-y-auto p-2 border border-gray-200 dark:border-gray-700 rounded-lg">
              {emojis.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => setNewIcon(emoji)}
                  className={`w-9 h-9 flex items-center justify-center rounded-lg text-lg transition-all duration-150 ${
                    newIcon === emoji
                      ? 'bg-blue-100 dark:bg-blue-500/20 ring-2 ring-blue-400 scale-110'
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                  aria-label={`Select icon ${emoji}`}
                >
                  {emoji}
                </button>
              ))}
            </div>

            <div className="flex gap-3 justify-end">
              <button
                type="button"
                onClick={() => setAddModalOpen(false)}
                className="px-4 py-2 text-[13px] font-medium text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleAdd}
                disabled={!newName.trim()}
                className="px-4 py-2 text-[13px] font-medium text-white bg-blue-500 rounded-full hover:bg-blue-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Add
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </>
  )
}
