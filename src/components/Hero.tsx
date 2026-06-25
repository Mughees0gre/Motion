import { motion } from 'framer-motion'

function Logo() {
  return (
    <svg width="18" height="18" viewBox="0 0 256 256" fill="none">
      <path
        fill="rgb(84, 84, 84)"
        className="dark:fill-gray-300"
        d="M 160 88 L 194 34 L 216 0 L 256 0 L 256 40 L 221.5 93.5 L 200 128 L 256 128 L 256 256 L 96 256 L 96 168 L 64.246 220 L 40 256 L 0 256 L 0 216 L 34 162 L 56 128 L 0 128 L 0 0 L 160 0 Z"
      />
    </svg>
  )
}

const navVariants = {
  hidden: { opacity: 0, y: -20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
}

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
}

const heroItemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as const } },
}

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#f0f0ee] dark:bg-[#0f0f11] transition-colors duration-300">
      {/* Background video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260508_215831_c6a8989c-d716-4d8d-8745-e972a2eec711.mp4"
          type="video/mp4"
        />
      </video>

      {/* Foreground content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Navbar */}
        <motion.nav
          variants={navVariants}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-center pt-4 sm:pt-6 px-4 sm:px-8 gap-2 sm:gap-3"
        >
          {/* Left logo pill */}
          <div
            className="flex items-center justify-center rounded-full w-10 h-10 sm:w-11 sm:h-11 shrink-0 bg-[#EDEDED] dark:bg-[#1c1c1f]"
          >
            <Logo />
          </div>

          {/* Right nav links pill */}
          <div
            className="flex items-center gap-4 sm:gap-10 rounded-xl px-4 sm:px-8 py-2.5 sm:py-3 bg-[#EDEDED] dark:bg-[#1c1c1f]"
          >
            {['Story', 'Products', 'Help', 'Support'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[12px] sm:text-[14px] font-medium text-gray-700 hover:text-gray-900 dark:text-gray-300 dark:hover:text-gray-100 transition-colors duration-200"
              >
                {item}
              </a>
            ))}
          </div>
        </motion.nav>

        {/* Hero content (bottom-left) */}
        <div className="flex-1 flex items-end pb-10 sm:pb-16 lg:pb-20 px-6 sm:px-12 md:px-20 lg:px-28">
          <motion.div
            className="max-w-xs"
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Badge */}
            <motion.a
              href="#"
              variants={heroItemVariants}
              className="inline-flex items-center gap-1.5 text-[11.5px] font-medium text-blue-500 hover:text-blue-600 transition-colors mb-3 group"
            >
              Seen on Shark Tank in India
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </motion.a>

            {/* Headline */}
            <motion.h1
              variants={heroItemVariants}
              className="text-[1.5rem] sm:text-[1.75rem] leading-[1.15] font-medium text-gray-900 dark:text-gray-100 tracking-tight mb-3"
            >
              Simple, smart prosthetics made for people who keep fighting.
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={heroItemVariants}
              className="text-[13px] text-gray-400 dark:text-gray-500 font-normal mb-3"
            >
              Reclaim your movement now.
            </motion.p>

            {/* CTA */}
            <motion.a
              href="#"
              variants={heroItemVariants}
              className="inline-flex items-center gap-2 text-[13px] font-medium text-blue-500 border border-blue-400 rounded-full px-5 py-2.5 hover:bg-blue-500 hover:text-white hover:border-blue-500 dark:border-blue-500/60 dark:hover:border-blue-500 transition-all duration-200 group"
            >
              Try a free fitting
              <span className="transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
