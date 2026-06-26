import { useState, useEffect, useCallback, useRef } from 'react'
import { motion } from 'framer-motion'
import { Search, Plus, Moon, Sun, Download, Upload, X } from 'lucide-react'
import Hero from './components/Hero'
import SkillsSection from './components/SkillsSection'
import ProjectCard from './components/ProjectCard'
import ProjectModal from './components/ProjectModal'
import ConfirmDialog from './components/ConfirmDialog'
import type { Project, Skill } from './types'
import { generateId } from './types'

const SEED_PROJECTS: Project[] = [
  {
    id: generateId(),
    title: 'E-Commerce Dashboard',
    description: 'A real-time admin dashboard with analytics, order management, and inventory tracking built for a multi-vendor marketplace.',
    tags: ['React', 'TypeScript', 'Tailwind', 'Node.js', 'CSS'],
    link: '#',
    createdAt: '2025-06-01T10:00:00.000Z',
  },
  {
    id: generateId(),
    title: 'Portfolio Website',
    description: 'Personal portfolio with an interactive project showcase, dark mode, drag-and-drop reordering, and skill-based project filtering.',
    tags: ['React', 'TypeScript', 'Framer', 'CSS', 'Git'],
    createdAt: '2025-06-10T10:00:00.000Z',
  },
  {
    id: generateId(),
    title: 'Next.js Blog Platform',
    description: 'A performant blog with MDX support, server-side rendering, dynamic routing, and a headless CMS integration.',
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Git'],
    link: '#',
    createdAt: '2025-05-15T10:00:00.000Z',
  },
  {
    id: generateId(),
    title: 'Component Library',
    description: 'A design system with 30+ reusable React components, Storybook documentation, and Figma-synced design tokens.',
    tags: ['React', 'TypeScript', 'Figma', 'npm', 'CSS'],
    link: '#',
    createdAt: '2025-04-20T10:00:00.000Z',
  },
  {
    id: generateId(),
    title: 'API Gateway Service',
    description: 'A lightweight API gateway handling rate limiting, authentication, and request routing for microservices.',
    tags: ['Node.js', 'JavaScript', 'Git', 'npm'],
    createdAt: '2025-03-10T10:00:00.000Z',
  },
  {
    id: generateId(),
    title: 'VS Code Theme Extension',
    description: 'A custom VS Code theme extension with semantic token coloring, published to the VS Code marketplace.',
    tags: ['TypeScript', 'JavaScript', 'VS Code', 'Git', 'npm'],
    createdAt: '2025-02-18T10:00:00.000Z',
  },
  {
    id: generateId(),
    title: 'Real-Time Chat App',
    description: 'A WebSocket-powered chat application with typing indicators, file sharing, and message search.',
    tags: ['React', 'Node.js', 'JavaScript', 'Git'],
    link: '#',
    createdAt: '2025-01-25T10:00:00.000Z',
  },
  {
    id: generateId(),
    title: 'Framer Motion UI Kit',
    description: 'A collection of reusable Framer Motion animation presets and layout components for rapid prototyping.',
    tags: ['React', 'Framer', 'TypeScript', 'Figma', 'npm'],
    createdAt: '2024-12-05T10:00:00.000Z',
  },
]

const DEFAULT_SKILLS: Skill[] = [
  { id: generateId(), name: 'React', icon: '⚛️', selected: true },
  { id: generateId(), name: 'TypeScript', icon: '🔷', selected: true },
  { id: generateId(), name: 'JavaScript', icon: '🟨', selected: true },
  { id: generateId(), name: 'Next.js', icon: '⏩', selected: true },
  { id: generateId(), name: 'Node.js', icon: '💚', selected: true },
  { id: generateId(), name: 'Tailwind', icon: '🎨', selected: true },
  { id: generateId(), name: 'Git', icon: '🔀', selected: true },
  { id: generateId(), name: 'VS Code', icon: '💻', selected: true },
  { id: generateId(), name: 'Figma', icon: '🖌️', selected: true },
  { id: generateId(), name: 'npm', icon: '📦', selected: true },
  { id: generateId(), name: 'Framer', icon: '🎭', selected: true },
  { id: generateId(), name: 'CSS', icon: '🎯', selected: true },
]

export default function App() {
  const [projects, setProjects] = useState<Project[]>([])
  const [skills, setSkills] = useState<Skill[]>(DEFAULT_SKILLS)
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
        const parsed = JSON.parse(stored) as Project[]
        if (Array.isArray(parsed) && parsed.length > 0) {
          setProjects(parsed)
          return
        }
      }
    } catch {
      // ignore parse errors
    }
    // Seed with sample projects if nothing is stored
    setProjects(SEED_PROJECTS)
  }, [])

  // Load skills from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('portfolioSkills')
      if (stored) {
        const parsed = JSON.parse(stored) as Skill[]
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSkills(parsed)
        }
      }
    } catch {
      // ignore parse errors, use defaults
    }
  }, [])

  // Save projects to localStorage on change
  useEffect(() => {
    localStorage.setItem('portfolioProjects', JSON.stringify(projects))
  }, [projects])

  // Save skills to localStorage on change
  useEffect(() => {
    localStorage.setItem('portfolioSkills', JSON.stringify(skills))
  }, [skills])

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

  const selectedSkillNames = new Set(
    skills.filter((s) => s.selected).map((s) => s.name.toLowerCase()),
  )
  const allSkillsSelected = selectedSkillNames.size === skills.length
  const skillProjectCounts: Record<string, number> = {}
  for (const skill of skills) {
    const key = skill.name.toLowerCase()
    skillProjectCounts[key] = projects.filter(
      (p) => p.tags && p.tags.some((t) => t.toLowerCase() === key),
    ).length
  }
  const hasActiveFilters = searchQuery !== '' || activeTag !== null || !allSkillsSelected
  const clearFilters = useCallback(() => {
    setSearchQuery('')
    setActiveTag(null)
  }, [])

  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags ?? []))).sort()

  const saveProject = useCallback(
    (data: { title: string; description: string; link: string; zip: string }) => {
      if (editingProject) {
        // Update existing project
        setProjects((prev) =>
          prev.map((p) =>
            p.id === editingProject.id
              ? { ...p, title: data.title, description: data.description || undefined, link: data.link || undefined, zip: data.zip || undefined }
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

  const handleToggleSkill = useCallback((id: string) => {
    setSkills((prev) =>
      prev.map((s) => (s.id === id ? { ...s, selected: !s.selected } : s)),
    )
  }, [])

  const handleAddSkill = useCallback((data: { name: string; icon: string }) => {
    const skill: Skill = {
      id: generateId(),
      name: data.name,
      icon: data.icon,
      selected: true,
    }
    setSkills((prev) => [...prev, skill])
  }, [])

  const filteredProjects = projects.filter((p) => {
    const matchesSearch = !searchQuery ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.description?.toLowerCase() ?? '').includes(searchQuery.toLowerCase())
    const matchesTag = !activeTag || (p.tags ?? []).includes(activeTag)
    // Filter by selected skills: project must have at least one tag
    // that matches a selected skill name, unless all skills are selected
    const matchesSkill =
      allSkillsSelected ||
      !p.tags ||
      p.tags.length === 0 ||
      p.tags.some((t) => selectedSkillNames.has(t.toLowerCase()))
    return matchesSearch && matchesTag && matchesSkill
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

      <SkillsSection skills={skills} onToggle={handleToggleSkill} onAdd={handleAddSkill} skillProjectCounts={skillProjectCounts} />

      {/* ─── Projects Section ─── */}
      <motion.section
        className="bg-[#f0f0ee] dark:bg-[#0f0f11] px-6 sm:px-12 md:px-20 lg:px-28 py-16 sm:py-20 lg:py-28 transition-colors duration-300"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.5, ease: 'easeOut' as const }}
      >
        <div className="flex items-center justify-between mb-1">
          <div>
            <motion.h2
              className="text-[1.75rem] sm:text-[2rem] font-medium text-gray-900 dark:text-gray-100 tracking-tight"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' as const }}
            >
              Projects
            </motion.h2>
            {projects.length > 0 && (
              <motion.p
                className="text-[13px] text-gray-400 dark:text-gray-500 mt-1"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: 0.15, ease: 'easeOut' as const }}
              >
                {hasActiveFilters ? `Showing ${filteredProjects.length} of ${projects.length} projects` : `${projects.length} projects`}
              </motion.p>
            )}
          </div>

          <div className="flex items-center gap-2">
            {/* Clear filters */}
            {hasActiveFilters && (
              <motion.button
                type="button"
                onClick={clearFilters}
                className="flex items-center gap-1 px-3 py-1.5 text-[12px] font-medium text-gray-500 dark:text-gray-400 bg-white dark:bg-[#1c1c1f] border border-gray-200 dark:border-gray-700 rounded-full hover:text-gray-700 dark:hover:text-gray-200 hover:border-gray-300 dark:hover:border-gray-500 transition-colors duration-200 shrink-0"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.2, delay: 0.1 }}
              >
                <X size={12} />
                Clear
              </motion.button>
            )}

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
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.15, ease: 'easeOut' as const }}
          >
            <p className="text-[13px] text-gray-400 dark:text-gray-500 mb-3">
              {activeTag
                ? `Showing ${filteredProjects.length} of ${projects.length} projects tagged "${activeTag}"`
                : hasActiveFilters
                  ? `Showing ${filteredProjects.length} of ${projects.length} projects`
                  : `${projects.length} projects`}
            </p>
            <div className="flex flex-wrap gap-2 mb-6">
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
            </div>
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
              : !allSkillsSelected
                ? 'No projects match your selected skills.'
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
