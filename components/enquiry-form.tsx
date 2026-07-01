'use client'

import { useState } from 'react'
import { CheckCircle2, Send } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Reveal } from '@/components/reveal'

const inputClass =
  'w-full rounded-xl border border-border/60 bg-secondary/50 px-4 py-3.5 text-sm text-foreground shadow-sm outline-none transition-all placeholder:text-muted-foreground/60 focus:border-gold focus:bg-white focus:ring-2 focus:ring-gold/20 hover:border-border'

const labelClass = 'block text-xs font-semibold uppercase tracking-[0.15em] text-primary/70 mb-2'

export function EnquiryForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="grain relative scroll-mt-24 overflow-hidden bg-primary py-24 lg:py-32">
      {/* Background orbs */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/4 top-0 h-96 w-96 rounded-full bg-gold/8 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-gold/5 blur-2xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: copy */}
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-gold">
                Get In Touch
              </p>
              <h2 className="font-serif text-4xl font-bold leading-tight text-white text-balance sm:text-5xl">
                Heard About James? Here's How to Book Him.
              </h2>
              <p className="mt-6 text-base leading-relaxed text-white/65">
                Whether you found James through the Super Self Summit, the McTimoney network, a colleague's recommendation, or his clinical work — this is the direct line. Fill in the form and James or his team will respond within 48 hours.
              </p>

              {/* Quick benefits */}
              <ul className="mt-10 space-y-4">
                {[
                  'Direct route from referral to confirmed booking',
                  'Trusted by event organisers, corporates, and health networks',
                  'Flexible formats: keynote, workshop, half-day',
                  'Responds within 48 hours',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
                      <CheckCircle2 className="h-3 w-3" />
                    </span>
                    <span className="text-sm text-white/70">{item}</span>
                  </li>
                ))}
              </ul>

              {/* Urgency note */}
              <div className="mt-10 rounded-xl border border-gold/20 bg-white/5 px-5 py-4">
                <p className="text-sm font-semibold text-gold">Limited availability for 2026</p>
                <p className="mt-1 text-xs text-white/55">James's speaking calendar fills quickly. Reach out early to secure your date.</p>
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal delay={0.15}>
            <div className="rounded-2xl bg-background/95 p-7 shadow-2xl shadow-black/30 backdrop-blur-sm sm:p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center gap-5 py-12 text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/15"
                    >
                      <CheckCircle2 className="h-8 w-8 text-gold" />
                    </motion.div>
                    <h3 className="font-serif text-2xl font-bold text-primary">
                      Thank you for your enquiry
                    </h3>
                    <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
                      Your message has been received. James or a member of the team will be in touch with you within 48 hours.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className={labelClass}>Full Name *</label>
                        <input id="name" name="name" type="text" required placeholder="Your full name" className={inputClass} />
                      </div>
                      <div>
                        <label htmlFor="email" className={labelClass}>Email Address *</label>
                        <input id="email" name="email" type="email" required placeholder="you@company.com" className={inputClass} />
                      </div>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="organisation" className={labelClass}>Organisation</label>
                        <input id="organisation" name="organisation" type="text" placeholder="Your company" className={inputClass} />
                      </div>
                      <div>
                        <label htmlFor="eventType" className={labelClass}>Type of Event</label>
                        <select id="eventType" name="eventType" defaultValue="" className={inputClass}>
                          <option value="" disabled>Select type…</option>
                          <option>Conference</option>
                          <option>Corporate Event</option>
                          <option>Summit</option>
                          <option>Workshop</option>
                          <option>Other</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="date" className={labelClass}>Preferred Date</label>
                      <input id="date" name="date" type="date" className={inputClass} />
                    </div>

                    <div>
                      <label htmlFor="message" className={labelClass}>Message</label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Tell James about your event, audience size, and what you're hoping to achieve…"
                        className={inputClass}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      className="group w-full bg-gold font-semibold text-forest shadow-md shadow-gold/25 transition-all hover:bg-gold-light hover:shadow-lg hover:shadow-gold/30 hover:scale-[1.01]"
                    >
                      <span className="flex items-center gap-2.5">
                        Send Enquiry
                        <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </Button>

                    <p className="text-center text-xs text-muted-foreground">
                      No spam. Your details are treated with total confidentiality.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
