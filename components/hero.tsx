'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { Play, Star, ChevronDown } from 'lucide-react'
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react'
import { Button } from '@/components/ui/button'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.2 } },
}

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
}

const stats = [
  { value: '4×', label: 'Super Self Summit', sub: 'Speaker' },
  { value: '15+', label: 'Years', sub: 'Transforming Lives' },
  { value: '5.0', label: 'Google', sub: 'Rating' },
]

const wordLine1 = 'A Life-Changing Illness'.split(' ')
const wordLine2 = "Became His Life's Work.".split(' ')

export function Hero() {
  const reduce = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.6], [0.55, 0.8])

  return (
    <section
      id="top"
      ref={sectionRef}
      className="grain relative flex min-h-screen flex-col overflow-hidden"
    >
      {/* ── Video / Image background ── */}
      <div className="absolute inset-0 z-0">
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster="/james-headshot.webp"
          aria-hidden
        >
          {/* Drop james-reel.mp4 into /public to activate */}
          <source src="/james-reel.mp4" type="video/mp4" />
        </video>
        {/* Fallback image shown while video loads or if no video */}
        <motion.div
          className="absolute inset-0"
          style={{ y: reduce ? '0%' : imageY }}
        >
          <Image
            src="/james-speaking.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-top"
            aria-hidden
          />
        </motion.div>
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-forest-deep via-forest/80 to-forest/60"
          style={{ opacity: overlayOpacity }}
          aria-hidden
        />
        {/* Bottom gradient fade to background */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent"
          aria-hidden
        />
      </div>

      {/* ── Decorative orbs ── */}
      <motion.div
        className="absolute right-1/4 top-1/3 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
        animate={reduce ? undefined : {
          scale: [1, 1.2, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden
      />
      <motion.div
        className="absolute left-1/4 top-1/2 h-64 w-64 rounded-full bg-gold/8 blur-2xl"
        animate={reduce ? undefined : {
          scale: [1.2, 1, 1.2],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        aria-hidden
      />

      {/* ── Content ── */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pb-24 pt-36 lg:px-8 lg:pt-44">
        <motion.div
          variants={container}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Eyebrow badge */}
          <motion.div variants={fadeUp} className="mb-8">
            <span className="inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-white/8 px-5 py-2 text-xs font-semibold tracking-[0.2em] text-gold backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
              </span>
              FROM LAWYER TO CHIROPRACTOR — THE STORY BEHIND THE SPEAKER
            </span>
          </motion.div>

          {/* Split-word headline */}
          <h1 className="font-serif text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-8xl">
            <span className="block overflow-hidden">
              {wordLine1.map((word, i) => (
                <motion.span
                  key={i}
                  variants={fadeUp}
                  className="mr-[0.25em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="block overflow-hidden">
              {wordLine2.map((word, i) => (
                <motion.span
                  key={i}
                  variants={fadeUp}
                  className={`mr-[0.25em] inline-block last:mr-0 ${
                    word === "Life's" || word === "Work."
                      ? 'shimmer-text'
                      : ''
                  }`}
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Sub-headline */}
          <motion.p
            variants={fadeUp}
            className="mt-7 max-w-xl text-lg font-light leading-relaxed text-white/75 sm:text-xl"
          >
            James was a lawyer. Then viral encephalitis changed everything. Recovery through chiropractic care led him to retrain, transform, and dedicate his life to helping others do the same.
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={fadeUp}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <Button
              asChild
              size="lg"
              className="group relative overflow-hidden bg-gold font-semibold text-forest shadow-lg shadow-gold/30 transition-all hover:shadow-xl hover:shadow-gold/40 hover:scale-[1.02]"
            >
              <a href="#offers" className="inline-flex items-center gap-2.5 px-8 py-3.5">
                Work With James
                <motion.span
                  className="inline-block"
                  animate={reduce ? undefined : { x: [0, 3, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                >
                  →
                </motion.span>
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="group border-white/30 bg-white/8 font-semibold text-white backdrop-blur-sm hover:border-white/60 hover:bg-white/15"
            >
              <a href="#speaking" className="inline-flex items-center gap-3 px-8 py-3.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/30 transition-all group-hover:bg-gold group-hover:ring-gold">
                  <Play className="h-3.5 w-3.5 translate-x-px fill-current" />
                </span>
                Watch James Speak
              </a>
            </Button>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={fadeUp}
            className="mt-14 flex flex-wrap gap-x-10 gap-y-6 border-t border-white/15 pt-10"
          >
            {stats.map((s, i) => (
              <div key={i} className="flex flex-col">
                <span className="font-serif text-4xl font-bold leading-none text-white">
                  {s.value}
                </span>
                <span className="mt-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                  {s.label}
                </span>
                <span className="text-xs text-white/50">{s.sub}</span>
              </div>
            ))}

            {/* Rating stars */}
            <div className="flex flex-col">
              <div className="flex gap-0.5">
                {[0,1,2,3,4].map((i) => (
                  <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                ))}
              </div>
              <span className="mt-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold">
                Google
              </span>
              <span className="text-xs text-white/50">Verified Reviews</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Floating headshot card */}
        <motion.div
          className="pointer-events-none absolute bottom-10 right-5 hidden lg:block lg:right-8 xl:right-16"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1.1, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="float-badge glass-dark relative h-[340px] w-[240px] overflow-hidden rounded-2xl shadow-2xl shadow-black/50 ring-1 ring-gold/20 xl:h-[400px] xl:w-[280px]">
            <Image
              src="/james-headshot.webp"
              alt="Dr James Harrison"
              fill
              sizes="280px"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest-deep/90 to-transparent p-5">
              <p className="font-serif text-sm font-bold text-white">Dr James Harrison</p>
              <p className="mt-0.5 text-xs text-gold">MCA Outstanding Achievement Award</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
      >
        <motion.div
          animate={reduce ? undefined : { y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-1.5 text-white/40"
        >
          <span className="text-[10px] uppercase tracking-[0.2em]">Scroll</span>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
