'use client'

import Image from 'next/image'
import { Flame, Sparkles, HeartPulse, Compass, ArrowRight } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'

const topics = [
  {
    icon: Flame,
    number: '01',
    title: 'Burnout Recovery and Prevention',
    desc: 'Practical frameworks drawn from personal experience and clinical practice to identify, recover from, and prevent burnout.',
  },
  {
    icon: Sparkles,
    number: '02',
    title: 'Resilience and Transformation',
    desc: 'How to turn adversity into advantage and build the psychological resilience to thrive under pressure.',
  },
  {
    icon: HeartPulse,
    number: '03',
    title: 'Optimal Wellbeing for Leaders',
    desc: 'The chiropractic and holistic health principles that keep high-performance leaders operating at their best.',
  },
  {
    icon: Compass,
    number: '04',
    title: 'Comfort Zone and Personal Growth',
    desc: 'A compelling call to action that challenges audiences to step beyond fear and into purposeful growth.',
  },
]

export function SpeakingTopics() {
  const reduce = useReducedMotion()

  return (
    <section id="speaking" className="scroll-mt-24 overflow-hidden bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <Reveal>
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Keynote Topics
            </p>
            <h2 className="font-serif text-4xl font-bold text-primary text-balance sm:text-5xl">
              James Speaks On
            </h2>
          </div>
        </Reveal>

        {/* Main layout */}
        <div className="grid items-center gap-12 lg:grid-cols-5 lg:gap-16">
          {/* Topics list — takes 3/5 */}
          <div className="order-2 lg:order-1 lg:col-span-3">
            <div className="space-y-4">
              {topics.map(({ icon: Icon, number, title, desc }, i) => (
                <Reveal key={title} delay={i * 0.1}>
                  <motion.div
                    className="group relative flex gap-5 rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-all duration-400 hover:border-gold/40 hover:shadow-lg hover:shadow-primary/8"
                    whileHover={{ x: 8 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {/* Number */}
                    <div className="shrink-0">
                      <span className="font-serif text-4xl font-bold text-border/80 transition-colors group-hover:text-gold/40 leading-none">
                        {number}
                      </span>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-secondary text-gold transition-colors group-hover:bg-primary group-hover:text-white">
                          <Icon className="h-4.5 w-4.5" />
                        </span>
                        <h3 className="font-serif text-lg font-bold text-primary leading-snug">
                          {title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {desc}
                      </p>
                    </div>

                    {/* Hover arrow */}
                    <ArrowRight className="absolute right-6 top-1/2 h-4 w-4 -translate-y-1/2 text-gold opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-1" aria-hidden />
                  </motion.div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.4}>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button
                  asChild
                  size="lg"
                  className="bg-gold font-semibold text-forest shadow-md shadow-gold/25 transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/30 hover:scale-[1.02]"
                >
                  <a href="#contact">Book James to Speak</a>
                </Button>
                <p className="text-sm text-muted-foreground">
                  4× Super Self Summit speaker alongside world-class thought leaders.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Image — takes 2/5 */}
          <Reveal className="order-1 lg:order-2 lg:col-span-2">
            <div className="relative">
              {/* Decorative dot grid */}
              <div
                className="absolute -right-6 -top-6 h-24 w-24 opacity-30"
                style={{
                  backgroundImage: 'radial-gradient(circle, var(--gold) 1px, transparent 1px)',
                  backgroundSize: '12px 12px',
                }}
                aria-hidden
              />
              <div
                className="absolute -bottom-6 -left-6 h-24 w-24 opacity-30"
                style={{
                  backgroundImage: 'radial-gradient(circle, var(--gold) 1px, transparent 1px)',
                  backgroundSize: '12px 12px',
                }}
                aria-hidden
              />

              <div className="relative overflow-hidden rounded-2xl shadow-2xl shadow-primary/25">
                <div className="relative aspect-[3/4]">
                  <Image
                    src="/james-podcast.png"
                    alt="Dr James Harrison speaking with a microphone during a podcast appearance"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/70 via-primary/10 to-transparent" />
                </div>

                {/* Overlay badge */}
                <motion.div
                  className="absolute bottom-6 left-6 right-6"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4, duration: 0.6 }}
                >
                  <div className="glass-dark rounded-xl p-4">
                    <p className="font-serif text-sm font-bold text-white">
                      &ldquo;One of the most impactful sessions our team has experienced.&rdquo;
                    </p>
                    <p className="mt-1 text-xs text-gold">— Event Organiser, Super Self Summit</p>
                  </div>
                </motion.div>
              </div>

              {/* Floating stat */}
              <motion.div
                className="float-badge glass absolute -right-4 top-8 rounded-xl px-4 py-3 shadow-lg sm:-right-8"
                animate={reduce ? undefined : {
                  y: [0, -8, 0],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <p className="font-serif text-2xl font-bold text-primary">4×</p>
                <p className="text-xs text-muted-foreground leading-tight">Super Self<br />Summit</p>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
