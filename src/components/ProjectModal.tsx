import { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import type { Project } from '../types'

interface ProjectModalProps {
  open: boolean
  editingProject: Project | null
  onClose: () => void
  onSave: (data: { title: string; description: string; link: string; zip: string; tags: string[] }) => void
}

export default function ProjectModal({ open, editingProject, onClose, onSave }: ProjectModalProps) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [link, setLink] = useState('')
  const [zip, setZip] = useState('')
  const [tagsInput, setTagsInput] = useState('')

  const modalRef = useRef<HTMLDivElement>(null)
  const titleInputRef = useRef<HTMLInputElement>(null)

  const isEditing = editingProject !== null

  // Reset or pre-fill form when modal opens
  useEffect(() => {
    if (open) {
      if (editingProject) {
        setTitle(editingProject.title)
        setDescription(editingProject.description ?? '')
        setLink(editingProject.link ?? '')
        setZip(editingProject.zip ?? '')
        setTagsInput(editingProject.tags?.join(', ') ?? '')
      } else {
        setTitle('')
        setDescription('')
        setLink('')
        setZip('')
        setTagsInput('')
      }
      setTimeout(() => titleInputRef.current?.focus(), 50)
    }
  }, [open, editingProject])

  const handleSave = useCallback(() => {
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return
    const parsedTags = [...new Set(
      tagsInput
        .split(',')
        .map((t) => t.trim())
        .filter((t) => t.length > 0)
    )]
    onSave({ title: trimmedTitle, description: description.trim(), link: link.trim(), zip: zip.trim(), tags: parsedTags })
  }, [title, description, link, zip, tagsInput, onSave])

  // Handle Escape key
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onClose])

  // Handle click outside modal
  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
        onClose()
      }
    },
    [onClose],
  )

  if (!open) return null

  return (
    <div className="bg-black/50 fixed inset-0 z-50" onClick={handleOverlayClick}>
      <motion.div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        className="bg-white dark:bg-[#18181b] rounded-lg shadow-xl dark:shadow-black/60 max-w-md w-full mx-4 p-6 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0, scale: 0.92, y: '-50%', x: '-50%' }}
        animate={{ opacity: 1, scale: 1, y: '-50%', x: '-50%' }}
        transition={{ duration: 0.2, ease: 'easeOut' as const }}
      >
        <h3 className="text-[1.125rem] font-medium text-gray-900 dark:text-gray-100 mb-5">
          {isEditing ? 'Edit Project' : 'Add Project'}
        </h3>

        <input
          ref={titleInputRef}
          type="text"
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 rounded px-4 py-2 mb-4 focus:outline-none focus:border-blue-500 text-[14px] text-gray-900 dark:text-gray-100 dark:bg-[#1c1c1f] placeholder-gray-400 dark:placeholder-gray-500"
        />

        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border border-gray-300 rounded px-4 py-2 mb-4 h-20 focus:outline-none focus:border-blue-500 text-[14px] text-gray-900 resize-none"
        />

        <input
          type="url"
          placeholder="Project Link (optional)"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 rounded px-4 py-2 mb-4 focus:outline-none focus:border-blue-500 text-[14px] text-gray-900 dark:text-gray-100 dark:bg-[#1c1c1f] placeholder-gray-400 dark:placeholder-gray-500"
        />

        <input
          type="url"
          placeholder="Zip File URL (optional)"
          value={zip}
          onChange={(e) => setZip(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 rounded px-4 py-2 mb-4 focus:outline-none focus:border-blue-500 text-[14px] text-gray-900 dark:text-gray-100 dark:bg-[#1c1c1f] placeholder-gray-400 dark:placeholder-gray-500"
        />

        <input
          type="text"
          placeholder="Tags (comma-separated, e.g. web, mobile, design)"
          value={tagsInput}
          onChange={(e) => setTagsInput(e.target.value)}
          className="w-full border border-gray-300 dark:border-gray-600 rounded px-4 py-2 mb-4 focus:outline-none focus:border-blue-500 text-[14px] text-gray-900 dark:text-gray-100 dark:bg-[#1c1c1f] placeholder-gray-400 dark:placeholder-gray-500"
        />

        <div className="flex gap-3 justify-end mt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-[13px] font-medium text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 text-[13px] font-medium text-white bg-blue-500 rounded-full hover:bg-blue-600 transition-colors"
          >
            {isEditing ? 'Save Changes' : 'Add Project'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
