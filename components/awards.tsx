'use client'

import { useEffect, useRef, useState } from 'react'
import { GraduationCap, Award, Trophy, Medal, Globe, Star } from 'lucide-react'
import { motion, useInView } from 'motion/react'
import { Reveal } from '@/components/reveal'

const bigStats = [
  { value: 15, suffix: '+', label: 'Years in Practice' },
  { value: 6, suffix: '', label: 'Major Awards & Honours' },
  { value: 4, suffix: '×', label: 'Super Self Summit Speaker' },
  { value: 500, suffix: '+', label: 'Patients Transformed' },
]

const credentials = [
  { icon: GraduationCap, label: 'First Class Masters Degree in Chiropractic' },
  { icon: Award, label: 'MCA Outstanding Achievement Award 2016' },
  { icon: Trophy, label: "MCA Chair's Special Award 2014" },
  { icon: Medal, label: 'Bronnie Herbertson Prize for Clinical Expertise' },
  { icon: Globe, label: 'Delegate of the Year, World Congress of Chiropractic Students, South Africa 2013' },
  { icon: Star, label: 'IFCO Scholarship for Chiropractic Leaders 2012' },
]

function AnimatedNumber({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1800
    const step = 16
    const increment = target / (duration / step)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, step)
    return () => clearInterval(timer)
  }, [inView, target])

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  )
}

export function Awards() {
  return (
    <section className="overflow-hidden bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <Reveal>
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Track Record
            </p>
            <h2 className="font-serif text-4xl font-bold text-primary text-balance sm:text-5xl">
              Credentials &amp; Recognition
            </h2>
          </div>
        </Reveal>

        {/* Big animated stats */}
        <div className="mb-20 grid grid-cols-2 gap-6 lg:grid-cols-4">
          {bigStats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1}>
              <motion.div
                className="group relative overflow-hidden rounded-2xl bg-secondary p-8 text-center"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gold/0 via-gold to-gold/0 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                <p className="font-serif text-5xl font-bold text-primary sm:text-6xl">
                  <AnimatedNumber target={s.value} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm font-medium text-muted-foreground">{s.label}</p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* Credentials grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {credentials.map(({ icon: Icon, label }, i) => (
            <Reveal key={label} delay={i * 0.08}>
              <motion.div
                className="group flex items-start gap-4 rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all hover:border-gold/30 hover:shadow-md"
                whileHover={{ x: 4 }}
                transition={{ duration: 0.2 }}
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-gold shadow-sm transition-colors group-hover:bg-primary group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="text-sm font-medium leading-snug text-foreground/85 text-pretty">
                  {label}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.4}>
          <div className="mt-10 rounded-2xl border border-gold/20 bg-secondary/60 px-8 py-6 text-center">
            <p className="text-sm italic leading-relaxed text-muted-foreground text-pretty">
              Previously served as{' '}
              <span className="font-semibold text-primary">PR Officer</span>,{' '}
              <span className="font-semibold text-primary">Newsletter Editor</span>, and{' '}
              <span className="font-semibold text-primary">Conference Organiser</span>{' '}
              for the McTimoney Chiropractic Association. Expert Witness for the Chiropractic Profession. Post Registration Trainer. Previously a lawyer.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
