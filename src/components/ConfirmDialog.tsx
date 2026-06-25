import { useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'

interface ConfirmDialogProps {
  open: boolean
  title: string
  message: string
  confirmLabel?: string
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = 'Delete',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null)

  // Handle Escape key
  useEffect(() => {
    if (!open) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [open, onCancel])

  // Handle click outside
  const handleOverlayClick = useCallback(
    (e: React.MouseEvent) => {
      if (dialogRef.current && !dialogRef.current.contains(e.target as Node)) {
        onCancel()
      }
    },
    [onCancel],
  )

  if (!open) return null

  return (
    <div className="bg-black/50 fixed inset-0 z-50" onClick={handleOverlayClick}>
      <motion.div
        ref={dialogRef}
        role="alertdialog"
        aria-modal="true"
        className="bg-white dark:bg-[#18181b] rounded-lg shadow-xl dark:shadow-black/60 max-w-sm w-full mx-4 p-6 fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0, scale: 0.92, y: '-50%', x: '-50%' }}
        animate={{ opacity: 1, scale: 1, y: '-50%', x: '-50%' }}
        transition={{ duration: 0.2, ease: 'easeOut' as const }}
      >
        <h3 className="text-[1.125rem] font-medium text-gray-900 dark:text-gray-100 mb-2">{title}</h3>
        <p className="text-[13px] text-gray-600 dark:text-gray-400 mb-6">{message}</p>

        <div className="flex gap-3 justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 text-[13px] font-medium text-gray-600 dark:text-gray-400 border border-gray-300 dark:border-gray-600 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 text-[13px] font-medium text-white bg-red-500 rounded-full hover:bg-red-600 transition-colors"
          >
            {confirmLabel}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
