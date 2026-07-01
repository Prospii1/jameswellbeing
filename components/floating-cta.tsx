'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Phone } from 'lucide-react'

export function FloatingCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const heroHeight = window.innerHeight
      setVisible(window.scrollY > heroHeight * 0.8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-40 lg:bottom-8 lg:right-8"
        >
          <a
            href="#contact"
            className="group flex items-center gap-3 rounded-full bg-gold py-3 pl-4 pr-5 font-semibold text-forest shadow-xl shadow-gold/30 transition-all duration-300 hover:bg-gold-light hover:shadow-2xl hover:shadow-gold/40 hover:scale-[1.04]"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest/10">
              <Phone className="h-3.5 w-3.5" />
            </span>
            <span className="text-sm">Book James</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
