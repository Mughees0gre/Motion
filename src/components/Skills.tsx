import { motion } from 'framer-motion'

interface Skill {
  name: string
  icon: React.ReactNode
}

const skills: Skill[] = [
  {
    name: 'React',
    icon: (
      <svg viewBox="0 0 256 256" fill="none" className="w-8 h-8">
        <ellipse cx="128" cy="128" rx="108" ry="42" stroke="#61DAFB" strokeWidth="10" fill="none" transform="rotate(0 128 128)" />
        <ellipse cx="128" cy="128" rx="108" ry="42" stroke="#61DAFB" strokeWidth="10" fill="none" transform="rotate(60 128 128)" />
        <ellipse cx="128" cy="128" rx="108" ry="42" stroke="#61DAFB" strokeWidth="10" fill="none" transform="rotate(120 128 128)" />
        <circle cx="128" cy="128" r="14" fill="#61DAFB" />
      </svg>
    ),
  },
  {
    name: 'TypeScript',
    icon: (
      <svg viewBox="0 0 256 256" fill="none" className="w-8 h-8">
        <rect x="20" y="20" width="216" height="216" rx="20" fill="#3178C6" />
        <text x="128" y="175" textAnchor="middle" fill="white" fontSize="140" fontFamily="Arial, sans-serif" fontWeight="700">
          TS
        </text>
      </svg>
    ),
  },
  {
    name: 'JavaScript',
    icon: (
      <svg viewBox="0 0 256 256" fill="none" className="w-8 h-8">
        <rect x="20" y="20" width="216" height="216" rx="20" fill="#F7DF1E" />
        <text x="128" y="175" textAnchor="middle" fill="#000" fontSize="140" fontFamily="Arial, sans-serif" fontWeight="700">
          JS
        </text>
      </svg>
    ),
  },
  {
    name: 'Next.js',
    icon: (
      <svg viewBox="0 0 256 256" fill="none" className="w-8 h-8">
        <rect x="20" y="20" width="216" height="216" rx="28" fill="currentColor" className="text-gray-900 dark:text-gray-100" />
        <text x="128" y="175" textAnchor="middle" fill="currentColor" className="text-[#f0f0ee] dark:text-[#0f0f11]" fontSize="140" fontFamily="Arial, sans-serif" fontWeight="700">
          N
        </text>
      </svg>
    ),
  },
  {
    name: 'Node.js',
    icon: (
      <svg viewBox="0 0 256 256" fill="none" className="w-8 h-8">
        <path
          d="M128 16 L232 72 L232 184 L128 240 L24 184 L24 72 Z"
          fill="#339933"
          stroke="#339933"
          strokeWidth="4"
        />
        <text x="128" y="165" textAnchor="middle" fill="white" fontSize="90" fontFamily="Arial, sans-serif" fontWeight="700">
          n
        </text>
      </svg>
    ),
  },
  {
    name: 'Tailwind',
    icon: (
      <svg viewBox="0 0 256 256" fill="none" className="w-8 h-8">
        <path
          d="M64 112 C64 80 80 64 112 64 C144 64 152 88 168 96 C184 104 208 104 208 136 C208 168 192 184 160 184 C128 184 120 160 104 152 C88 144 64 144 64 112Z"
          stroke="#06B6D4"
          strokeWidth="10"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    name: 'Git',
    icon: (
      <svg viewBox="0 0 256 256" fill="none" className="w-8 h-8">
        <circle cx="80" cy="48" r="24" stroke="#F05032" strokeWidth="10" fill="none" />
        <circle cx="80" cy="208" r="24" stroke="#F05032" strokeWidth="10" fill="none" />
        <circle cx="208" cy="128" r="24" stroke="#F05032" strokeWidth="10" fill="none" />
        <line x1="80" y1="72" x2="80" y2="184" stroke="#F05032" strokeWidth="10" />
        <line x1="96" y1="64" x2="192" y2="116" stroke="#F05032" strokeWidth="10" />
        <line x1="192" y1="140" x2="96" y2="192" stroke="#F05032" strokeWidth="10" />
      </svg>
    ),
  },
  {
    name: 'VS Code',
    icon: (
      <svg viewBox="0 0 256 256" fill="none" className="w-8 h-8">
        <path
          d="M84 56 L28 96 L28 160 L84 200 L192 144 L220 128 L192 112 L84 56Z"
          fill="#007ACC"
        />
        <path
          d="M84 200 L84 144 L192 112"
          stroke="#0066A8"
          strokeWidth="8"
          fill="none"
        />
        <path
          d="M84 56 L84 112 L192 144"
          stroke="#1F9CF0"
          strokeWidth="8"
          fill="none"
        />
      </svg>
    ),
  },
  {
    name: 'Figma',
    icon: (
      <svg viewBox="0 0 256 256" fill="none" className="w-8 h-8">
        <rect x="96" y="16" width="64" height="64" rx="16" fill="#F24E1E" />
        <rect x="96" y="80" width="64" height="64" rx="16" fill="#FF7262" />
        <rect x="96" y="144" width="64" height="64" rx="16" fill="#0ACF83" />
        <circle cx="128" cy="80" r="32" fill="#A259FF" />
        <path d="M96 80 A32 32 0 0 1 160 80 A32 32 0 0 1 96 80" fill="#1ABCFE" />
      </svg>
    ),
  },
  {
    name: 'npm',
    icon: (
      <svg viewBox="0 0 256 256" fill="none" className="w-8 h-8">
        <rect x="16" y="44" width="224" height="168" rx="16" fill="#CB3837" />
        <rect x="108" y="76" width="40" height="104" fill="#CB3837" stroke="white" strokeWidth="6" />
        <rect x="44" y="76" width="40" height="72" fill="white" />
        <rect x="172" y="76" width="40" height="72" fill="white" />
      </svg>
    ),
  },
  {
    name: 'Framer',
    icon: (
      <svg viewBox="0 0 256 256" fill="none" className="w-8 h-8">
        <rect x="32" y="32" width="192" height="192" rx="24" fill="currentColor" className="text-gray-900 dark:text-gray-100" />
        <path
          d="M80 72 L160 72 L160 108 L120 108 L120 124 L140 124 L140 156 L120 156 L120 192 L80 192 Z"
          fill="currentColor"
          className="text-[#f0f0ee] dark:text-[#0f0f11]"
        />
      </svg>
    ),
  },
  {
    name: 'CSS',
    icon: (
      <svg viewBox="0 0 256 256" fill="none" className="w-8 h-8">
        <rect x="36" y="24" width="184" height="208" rx="16" fill="#1572B6" />
        <text x="128" y="175" textAnchor="middle" fill="white" fontSize="120" fontFamily="Arial, sans-serif" fontWeight="700">
          CSS
        </text>
      </svg>
    ),
  },
]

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

export default function Skills() {
  return (
    <motion.section
      className="bg-[#f0f0ee] dark:bg-[#0f0f11] px-6 sm:px-12 md:px-20 lg:px-28 py-16 sm:py-20 lg:py-28 transition-colors duration-300"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5, ease: 'easeOut' as const }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.h2
          className="text-[1.75rem] sm:text-[2rem] font-medium text-gray-900 dark:text-gray-100 tracking-tight mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 0.1, ease: 'easeOut' as const }}
        >
          Skills &amp; Tools
        </motion.h2>

        <motion.div
          className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4"
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill.name}
              variants={skillVariants}
              className="flex flex-col items-center gap-2 py-4 px-3 rounded-xl bg-white/60 dark:bg-[#18181b]/60 backdrop-blur-sm border border-gray-200/60 dark:border-gray-700/40 hover:bg-white dark:hover:bg-[#18181b] hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-sm dark:hover:shadow-black/20 transition-all duration-200 cursor-default"
            >
              <div className="flex items-center justify-center w-10 h-10">
                {skill.icon}
              </div>
              <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400 text-center leading-tight">
                {skill.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.section>
  )
}
