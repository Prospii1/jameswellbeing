'use client'

import { Star } from 'lucide-react'
import { motion } from 'motion/react'
import { Reveal } from '@/components/reveal'

const testimonials = [
  {
    quote:
      'James has been vital in gaining confidence after trying to manage 2 bulging discs in my lower back. I slowly lost all of my fitness and strength and put limitations on my life to avoid pain. James helped me transform this.',
    source: 'Verified Google Review',
    initials: 'S.M.',
  },
  {
    quote:
      'A great and welcoming team that have your wellbeing at heart. James has worked wonders to take me from shying from some exercises to now, back to regular exercise, hiking, and even mountain climbing.',
    source: 'Verified Google Review',
    initials: 'R.T.',
    featured: true,
  },
  {
    quote:
      'I have been seeing James for monthly chiropractic treatment for years. He is always welcoming and kind. When I leave, I feel another foot taller and ready to conquer the world.',
    source: 'Verified Google Review',
    initials: 'C.W.',
  },
]

export function Testimonials() {
  return (
    <section className="overflow-hidden bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        {/* Header */}
        <Reveal>
          <div className="mx-auto mb-16 max-w-2xl text-center">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
              Testimonials
            </p>
            <h2 className="font-serif text-4xl font-bold text-primary text-balance sm:text-5xl">
              Lives Transformed
            </h2>
            <div className="mt-5 flex items-center justify-center gap-2">
              <div className="flex gap-0.5">
                {[0,1,2,3,4].map((i) => (
                  <Star key={i} className="h-5 w-5 fill-gold text-gold" />
                ))}
              </div>
              <span className="text-sm font-semibold text-primary">5.0 on Google Reviews</span>
            </div>
          </div>
        </Reveal>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.quote} delay={i * 0.12}>
              <motion.figure
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl p-8 transition-all duration-500 ${
                  t.featured
                    ? 'bg-primary text-primary-foreground shadow-2xl shadow-primary/30'
                    : 'border border-border/60 bg-card shadow-md hover:border-gold/30 hover:shadow-xl hover:shadow-primary/8'
                }`}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              >
                {t.featured && (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-forest-deep" aria-hidden />
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold to-gold-light rounded-t-2xl" aria-hidden />
                  </>
                )}

                <div className="relative flex flex-col h-full">
                  {/* Stars */}
                  <div className="mb-6 flex gap-0.5">
                    {[0,1,2,3,4].map((j) => (
                      <Star
                        key={j}
                        className={`h-4 w-4 fill-gold text-gold`}
                      />
                    ))}
                  </div>

                  {/* Large quote mark */}
                  <div
                    className={`absolute right-6 top-6 font-serif text-8xl font-bold leading-none select-none ${
                      t.featured ? 'text-white/5' : 'text-primary/5'
                    }`}
                    aria-hidden
                  >
                    &ldquo;
                  </div>

                  {/* Quote */}
                  <blockquote
                    className={`relative flex-1 text-base leading-relaxed ${
                      t.featured ? 'text-white/85' : 'text-foreground/85'
                    }`}
                  >
                    <p>&ldquo;{t.quote}&rdquo;</p>
                  </blockquote>

                  {/* Attribution */}
                  <figcaption className="mt-8 flex items-center gap-3 border-t border-white/10 pt-6">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        t.featured
                          ? 'bg-gold/20 text-gold'
                          : 'bg-secondary text-primary'
                      }`}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <p className={`text-xs font-semibold ${t.featured ? 'text-white' : 'text-primary'}`}>
                        {t.source}
                      </p>
                      <p className={`text-xs ${t.featured ? 'text-gold' : 'text-muted-foreground'}`}>
                        ★ Verified Patient
                      </p>
                    </div>
                  </figcaption>
                </div>
              </motion.figure>
            </Reveal>
          ))}
        </div>

        {/* Bottom pull-quote */}
        <Reveal delay={0.4}>
          <div className="mx-auto mt-20 max-w-3xl text-center">
            <p className="font-serif text-2xl font-medium italic leading-relaxed text-primary/70 text-balance sm:text-3xl">
              &ldquo;When I leave, I feel another foot taller and ready to conquer the world.&rdquo;
            </p>
            <p className="mt-4 text-sm font-semibold text-gold">— Patient, Connective Chiropractic</p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
