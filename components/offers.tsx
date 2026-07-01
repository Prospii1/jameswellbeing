'use client'

import { Mic, TrendingUp, Users, ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { Reveal } from '@/components/reveal'

const offers = [
  {
    icon: Mic,
    eyebrow: 'For Event Organisers & Corporates',
    title: 'Keynote Speaking',
    text: "If you're looking for a speaker who will genuinely move your audience — not just fill a slot — James is available for conferences, summits, and corporate events on burnout, resilience, and optimal leadership.",
    cta: 'Enquire About Speaking',
    href: '#contact',
    highlight: false,
  },
  {
    icon: TrendingUp,
    eyebrow: 'For Professionals in Burnout',
    title: '1-to-1 Mentorship',
    text: "If you're a professional, entrepreneur, or business owner hitting a wall — James has been exactly where you are. This is not generic coaching. It's a guided transformation from someone who lived it.",
    cta: 'Explore Mentorship',
    href: '#contact',
    highlight: true,
  },
  {
    icon: Users,
    eyebrow: 'For Those Ready to Go Deeper',
    title: 'The Inner Circle',
    text: "For people who want ongoing access to James's thinking, community, and tools — not a one-off session. Videos, content, and direct access to James as part of an exclusive membership.",
    cta: 'Join the Inner Circle',
    href: '#contact',
    highlight: false,
  },
]

export function Offers() {
  return (
    <section id="offers" className="scroll-mt-24 bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal>
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Work With James
            </p>
            <h2 className="font-serif text-4xl font-bold text-primary text-balance sm:text-5xl">
              How James Can Help You
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Whether you need a speaker, a coach, or a community — James meets you where you are.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {offers.map(({ icon: Icon, eyebrow, title, text, cta, href, highlight }, i) => (
            <Reveal key={title} delay={i * 0.12}>
              <motion.div
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-8 transition-all duration-500 ${
                  highlight
                    ? 'border-gold/40 bg-primary text-primary-foreground shadow-2xl shadow-primary/30'
                    : 'border-border/60 bg-card shadow-md hover:border-gold/30 hover:shadow-xl hover:shadow-primary/10'
                }`}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {highlight && (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-forest-deep opacity-100" aria-hidden />
                )}
                {/* Gold top accent line */}
                <div
                  className={`absolute inset-x-0 top-0 h-1 rounded-t-2xl bg-gradient-to-r from-gold to-gold-light transition-opacity ${
                    highlight ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                  }`}
                  aria-hidden
                />

                <div className="relative">
                  {/* Eyebrow */}
                  <p className={`mb-4 text-[10px] font-bold uppercase tracking-[0.25em] ${highlight ? 'text-gold' : 'text-gold/80'}`}>
                    {eyebrow}
                  </p>

                  {/* Icon */}
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-xl transition-colors ${
                      highlight
                        ? 'bg-white/10 text-gold'
                        : 'bg-secondary text-primary group-hover:bg-primary/8'
                    }`}
                  >
                    <Icon className="h-7 w-7" />
                  </span>

                  {/* Title */}
                  <h3
                    className={`mt-6 font-serif text-2xl font-bold leading-tight ${
                      highlight ? 'text-white' : 'text-primary'
                    }`}
                  >
                    {title}
                  </h3>

                  {/* Body */}
                  <p
                    className={`mt-4 flex-1 text-sm leading-relaxed ${
                      highlight ? 'text-white/70' : 'text-muted-foreground'
                    }`}
                  >
                    {text}
                  </p>

                  {/* CTA */}
                  <a
                    href={href}
                    className={`mt-8 inline-flex items-center gap-2 text-sm font-semibold transition-all ${
                      highlight
                        ? 'text-gold hover:text-gold-light'
                        : 'text-primary hover:text-gold'
                    }`}
                  >
                    {cta}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
