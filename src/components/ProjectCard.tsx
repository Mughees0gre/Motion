import { useCallback } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink, Download, Trash2, Pencil, GripVertical } from 'lucide-react'
import type { Project } from '../types'

interface ProjectCardProps {
  project: Project
  index: number
  isDragOver: boolean
  onDelete: (id: string) => void
  onEdit: (project: Project) => void
  onDragStart: (e: React.DragEvent, index: number) => void
  onDragEnd: (e: React.DragEvent) => void
}

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: 'easeOut' as const } },
}

export default function ProjectCard({ project, index, isDragOver, onDelete, onEdit, onDragStart, onDragEnd }: ProjectCardProps) {
  const handleDragStart = useCallback((e: React.DragEvent) => {
    onDragStart(e, index)
  }, [index, onDragStart])

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDragEnd={onDragEnd}
      className={`rounded-lg transition-all duration-200 ${
        isDragOver
          ? 'scale-[1.02]'
          : ''
      }`}
    >
    <motion.div
      variants={cardVariants}
      className={`bg-white dark:bg-[#18181b] border rounded-lg p-6 hover:shadow-lg dark:hover:shadow-black/40 transition-shadow duration-200 ${
        isDragOver
          ? 'border-blue-400 dark:border-blue-500 shadow-lg dark:shadow-black/60'
          : 'border-gray-200 dark:border-gray-700'
      }`}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="text-[1rem] font-medium text-gray-900 dark:text-gray-100">{project.title}</h3>
        <span className="shrink-0 text-gray-300 dark:text-gray-600 cursor-grab active:cursor-grabbing mt-0.5">
          <GripVertical size={14} />
        </span>
      </div>
      {project.description && (
        <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">{project.description}</p>
      )}
      {project.tags && project.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="inline-block text-[11px] font-medium text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 rounded-full px-2.5 py-0.5"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
      <div className="flex gap-2 items-center">
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[12px] text-blue-500 hover:text-blue-600 transition-colors"
          >
            <ExternalLink size={12} />
            Link
          </a>
        )}
        {project.zip && (
          <a
            href={project.zip}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[12px] text-blue-500 hover:text-blue-600 transition-colors"
          >
            <Download size={12} />
            Download
          </a>
        )}          <button
            type="button"
            onClick={() => onEdit(project)}
            className="text-[12px] text-gray-400 hover:text-blue-500 transition-colors"
            aria-label={`Edit ${project.title}`}
          >
            <Pencil size={12} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(project.id)}
            className="text-[12px] text-gray-400 hover:text-red-500 transition-colors"
            aria-label={`Delete ${project.title}`}
          >
            <Trash2 size={14} />
          </button>
        </div>
    </motion.div>
    </div>
  )
}
