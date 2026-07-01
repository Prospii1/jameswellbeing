'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { Reveal } from '@/components/reveal'

const timeline = [
  {
    year: 'Early Career',
    title: 'A Life in Law',
    body: 'James began his career immersed in the high-pressure world of the legal profession — driven, ambitious, and living at full pace.',
  },
  {
    year: 'The Turning Point',
    title: 'Diagnosed with Viral Encephalitis',
    body: 'A serious and frightening illness forced him to confront his health, his priorities, and the way he was truly living — everything changed.',
  },
  {
    year: 'The Recovery',
    title: 'Healed Through Chiropractic Care',
    body: 'Chiropractic treatment helped James rebuild. The transformation was so profound that he retrained as a chiropractor himself.',
  },
  {
    year: 'Today',
    title: 'Award-Winning Speaker & Mentor',
    body: 'Dr James Harrison now helps professionals, entrepreneurs, and business owners overcome burnout and transform how they live and lead.',
  },
]

export function Story() {
  return (
    <section id="story" className="scroll-mt-24 overflow-hidden bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Section header */}
        <Reveal>
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              James's Story
            </p>
            <h2 className="font-serif text-4xl font-bold leading-tight text-primary text-balance sm:text-5xl">
              From Lawyer to Chiropractor.{' '}
              <span className="italic text-gold">From Patient to Practitioner.</span>
            </h2>
          </div>
        </Reveal>

        <div className="grid items-start gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left: Image with decorative frame */}
          <Reveal>
            <div className="relative lg:sticky lg:top-28">
              <div className="absolute -left-4 -top-4 h-32 w-32 rounded-tl-3xl border-l-2 border-t-2 border-gold/40" aria-hidden />
              <div className="absolute -bottom-4 -right-4 h-32 w-32 rounded-br-3xl border-b-2 border-r-2 border-gold/40" aria-hidden />
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-2xl shadow-primary/20">
                <Image
                  src="/james-story.png"
                  alt="Dr James Harrison at Connective Chiropractic"
                  fill
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  className="object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <blockquote className="font-serif text-xl font-medium italic leading-snug text-white text-balance sm:text-2xl">
                    &ldquo;Life is too short to live with regrets or to not transform in the way you want or need.&rdquo;
                  </blockquote>
                  <p className="mt-3 text-sm font-semibold text-gold">— Dr James Harrison</p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 top-2 bottom-2 w-px bg-gradient-to-b from-gold/60 via-gold/20 to-transparent" aria-hidden />

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <motion.div
                    className="relative pl-16"
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    {/* Circle on timeline */}
                    <div className="absolute left-0 top-1 flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold/40 bg-secondary shadow-sm">
                      <span className="h-3 w-3 rounded-full bg-gold" />
                    </div>

                    <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
                      {item.year}
                    </p>
                    <h3 className="font-serif text-xl font-bold text-primary sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-base leading-relaxed text-muted-foreground">
                      {item.body}
                    </p>
                  </motion.div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.4}>
              <div className="mt-12 pl-16">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-all hover:text-gold"
                >
                  <span className="relative">
                    Work with James
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
                  </span>
                  <motion.span
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                  >
                    →
                  </motion.span>
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
