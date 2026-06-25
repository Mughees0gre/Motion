import { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, Moon, Sun, Download, Upload } from 'lucide-react'
import Hero from './components/Hero'
import ProjectCard from './components/ProjectCard'
import ProjectModal from './components/ProjectModal'
import ConfirmDialog from './components/ConfirmDialog'
import type { Project } from './types'
import { generateId } from './types'

export default function App() {
  const [projects, setProjects] = useState<Project[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [deletingProjectId, setDeletingProjectId] = useState<string | null>(null)
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)
  const [importConfirmOpen, setImportConfirmOpen] = useState(false)
  const [pendingImport, setPendingImport] = useState<Project[] | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [darkMode, setDarkMode] = useState(() => {
    const stored = localStorage.getItem('portfolioDarkMode')
    return stored ? stored === 'true' : false
  })

  const deletingProject = deletingProjectId
    ? projects.find((p) => p.id === deletingProjectId) ?? null
    : null

  // Toggle dark class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
    localStorage.setItem('portfolioDarkMode', String(darkMode))
  }, [darkMode])

  // Load projects from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('portfolioProjects')
      if (stored) {
        setProjects(JSON.parse(stored) as Project[])
      }
    } catch {
      // ignore parse errors
    }
  }, [])

  // Save projects to localStorage on change
  useEffect(() => {
    localStorage.setItem('portfolioProjects', JSON.stringify(projects))
  }, [projects])

  const openAddModal = useCallback(() => {
    setEditingProject(null)
    setModalOpen(true)
  }, [])

  const openEditModal = useCallback((project: Project) => {
    setEditingProject(project)
    setModalOpen(true)
  }, [])

  const closeModal = useCallback(() => {
    setModalOpen(false)
    setEditingProject(null)
  }, [])

  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags ?? []))).sort()

  const saveProject = useCallback(
    (data: { title: string; description: string; link: string; zip: string; tags: string[] }) => {
      if (editingProject) {
        // Update existing project
        setProjects((prev) =>
          prev.map((p) =>
            p.id === editingProject.id
              ? {
                  ...p,
                  title: data.title,
                  description: data.description || undefined,
                  link: data.link || undefined,
                  zip: data.zip || undefined,
                  tags: data.tags.length > 0 ? data.tags : undefined,
                }
              : p,
          ),
        )
      } else {
        // Add new project
        const project: Project = {
          id: generateId(),
          title: data.title,
          description: data.description || undefined,
          link: data.link || undefined,
          zip: data.zip || undefined,
          tags: data.tags.length > 0 ? data.tags : undefined,
          createdAt: new Date().toISOString(),
        }
        setProjects((prev) => [project, ...prev])
      }
      setModalOpen(false)
      setEditingProject(null)
    },
    [editingProject],
  )

  const deleteProject = useCallback((id: string) => {
    setDeletingProjectId(id)
  }, [])

  const confirmDelete = useCallback(() => {
    if (!deletingProjectId) return
    setProjects((prev) => prev.filter((p) => p.id !== deletingProjectId))
    setDeletingProjectId(null)
  }, [deletingProjectId])

  const cancelDelete = useCallback(() => {
    setDeletingProjectId(null)
  }, [])

  const handleExport = useCallback(() => {
    const json = JSON.stringify(projects, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `portfolio-projects-${new Date().toISOString().slice(0, 10)}.json`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [projects])

  const handleImportClick = useCallback(() => {
    fileInputRef.current?.click()
  }, [])

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string)
        if (!Array.isArray(data)) {
          alert('Invalid file format. Expected an array of projects.')
          return
        }
        // Basic validation - each item must have at least an id and title
        const valid = data.every(
          (item: unknown) =>
            typeof item === 'object' &&
            item !== null &&
            'id' in (item as Record<string, unknown>) &&
            'title' in (item as Record<string, unknown>),
        )
        if (!valid) {
          alert('Invalid project data. Each project must have an id and title.')
          return
        }
        const imported = data as Project[]
        if (projects.length > 0) {
          setPendingImport(imported)
          setImportConfirmOpen(true)
        } else {
          setProjects(imported)
        }
      } catch {
        alert('Invalid JSON file.')
      }
    }
    reader.readAsText(file)
    // Reset input so the same file can be re-imported
    e.target.value = ''
  }, [projects])

  const confirmImport = useCallback(() => {
    if (pendingImport) {
      setProjects(pendingImport)
      setPendingImport(null)
      setImportConfirmOpen(false)
    }
  }, [pendingImport])

  const cancelImport = useCallback(() => {
    setPendingImport(null)
    setImportConfirmOpen(false)
  }, [])

  const filteredProjects = projects.filter((p) => {
    const matchesSearch = !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.description?.toLowerCase() ?? '').includes(searchQuery.toLowerCase())
    const matchesTag = !activeTag || (p.tags ?? []).includes(activeTag)
    return matchesSearch && matchesTag
  })

  const handleDragStart = useCallback((e: React.DragEvent, index: number) => {
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', String(index))
  }, [])

  const handleDragOver = useCallback((e: React.DragEvent, index: number) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    setDragOverIndex(index)
  }, [])

  const handleDragEnd = useCallback(() => {
    setDragOverIndex(null)
  }, [])

  const handleDrop = useCallback(
    (e: React.DragEvent, dropIndex: number) => {
      e.preventDefault()
      setDragOverIndex(null)

      const dragIndexStr = e.dataTransfer.getData('text/plain')
      if (!dragIndexStr) return
      const dragIndex = Number(dragIndexStr)
      if (dragIndex === dropIndex) return

      const draggedId = filteredProjects[dragIndex]?.id
      if (!draggedId) return

      // Reorder the full projects array by finding indices by id
      const realDragIndex = projects.findIndex((p) => p.id === draggedId)
      const realDropId = filteredProjects[dropIndex]?.id
      const realDropIndex = projects.findIndex((p) => p.id === realDropId)

      if (realDragIndex === -1 || realDropIndex === -1) return

      setProjects((prev) => {
        const updated = [...prev]
        const [moved] = updated.splice(realDragIndex, 1)
        updated.splice(realDropIndex, 0, moved)
        return updated
      })
    },
    [filteredProjects, projects],
  )

  return (
    <>
      <Hero />

      {/* ─── Projects Section ─── */}
      <motion.section
        className="bg-[#f0f0ee] dark:bg-[#0f0f11] px-6 sm:px-12 md:px-20 lg:px-28 py-16 sm:py-20 lg:py-28 transition-colors duration-300"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5, ease: 'easeOut' as const }}
      >
        <div className="flex items-center justify-between mb-6">
          <motion.h2
            className="text-[1.75rem] sm:text-[2rem] font-medium text-gray-900 dark:text-gray-100 tracking-tight"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' as const }}
          >
            Projects
          </motion.h2>

          {/* Dark mode toggle */}
          <motion.button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            className="flex items-center justify-center w-9 h-9 rounded-full bg-white dark:bg-[#1c1c1f] border border-gray-200 dark:border-gray-700 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors duration-200 shrink-0"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.15 }}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <Sun size={15} /> : <Moon size={15} />}
          </motion.button>
        </div>

        {/* Search input */}
        <div className="relative mb-8 max-w-sm">
          <Search
            size={14}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-[13px] bg-white dark:bg-[#1c1c1f] border border-gray-200 dark:border-gray-700 rounded-lg text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors duration-200"
          />
        </div>

        {/* Tag filter buttons */}
        {allTags.length > 0 && (
          <motion.div
            className="flex flex-wrap gap-2 mb-6"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.15, ease: 'easeOut' as const }}
          >
            <button
              type="button"
              onClick={() => setActiveTag(null)}
              className={`text-[12px] font-medium rounded-full px-3 py-1.5 transition-colors duration-200 ${
                activeTag === null
                  ? 'bg-blue-500 text-white'
                  : 'bg-white dark:bg-[#18181b] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-500'
              }`}
            >
              All
            </button>
            {allTags.map((tag) => (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveTag(tag)}
                className={`text-[12px] font-medium rounded-full px-3 py-1.5 transition-colors duration-200 ${
                  activeTag === tag
                    ? 'bg-blue-500 text-white'
                    : 'bg-white dark:bg-[#18181b] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-500'
                }`}
              >
                {tag}
              </button>
            ))}
          </motion.div>
        )}

        {projects.length === 0 ? (
          <motion.p
            className="text-gray-400 dark:text-gray-500 text-center py-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' as const }}
          >
            No projects yet. Add your first one!
          </motion.p>
        ) : filteredProjects.length === 0 ? (
          <motion.p
            className="text-gray-400 dark:text-gray-500 text-center py-12"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2, ease: 'easeOut' as const }}
          >
            {activeTag
              ? `No projects tagged "${activeTag}".`
              : 'No projects match your search.'}
          </motion.p>
        ) : (
          <>
            {filteredProjects.length > 1 && (
              <p className="text-[11px] text-gray-400 dark:text-gray-500 mb-3">
                Drag cards to reorder
              </p>
            )}
            <div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  onDragOver={(e) => handleDragOver(e, index)}
                  onDrop={(e) => handleDrop(e, index)}
                >
                  <ProjectCard
                    project={project}
                    index={index}
                    isDragOver={dragOverIndex === index}
                    onDelete={deleteProject}
                    onEdit={openEditModal}
                    onDragStart={handleDragStart}
                    onDragEnd={handleDragEnd}
                  />
                </div>
              ))}
            </div>
          </>
        )}

        {/* Add / Export / Import buttons */}
        <div className="flex justify-center gap-3 mt-12">
          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-500 text-white rounded-full font-medium text-[13px] hover:bg-blue-600 transition-colors"
          >
            <Plus size={16} />
            Add Project
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#18181b] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 rounded-full font-medium text-[13px] hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <Download size={14} />
            Export
          </button>
          <button
            type="button"
            onClick={handleImportClick}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-[#18181b] text-gray-600 dark:text-gray-400 border border-gray-200 dark:border-gray-700 rounded-full font-medium text-[13px] hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            <Upload size={14} />
            Import
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </motion.section>

      <ProjectModal
        open={modalOpen}
        editingProject={editingProject}
        onClose={closeModal}
        onSave={saveProject}
      />

      <ConfirmDialog
        open={deletingProject !== null}
        title="Delete Project"
        message={`Are you sure you want to delete "${deletingProject?.title ?? ''}"? This cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />

      <ConfirmDialog
        open={importConfirmOpen}
        title="Import Projects"
        message={`This will replace all ${projects.length} existing projects with ${pendingImport?.length ?? 0} imported projects. Continue?`}
        confirmLabel="Import"
        onConfirm={confirmImport}
        onCancel={cancelImport}
      />
    </>
  )
}
