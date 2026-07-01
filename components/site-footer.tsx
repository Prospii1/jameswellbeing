type IconProps = { className?: string }

function InstagramIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function LinkedinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14zM7.12 20.45H3.55V9h3.57v11.45zM22.22 0H1.77C.8 0 0 .77 0 1.73v20.54C0 23.22.8 24 1.77 24h20.45c.97 0 1.78-.78 1.78-1.73V1.73C24 .77 23.19 0 22.22 0z" />
    </svg>
  )
}

function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.95.93-1.95 1.88v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.08 24 18.09 24 12.07z" />
    </svg>
  )
}

const quickLinks = [
  { label: 'About James', href: '#story' },
  { label: 'Keynote Speaking', href: '#speaking' },
  { label: '1-to-1 Mentorship', href: '#offers' },
  { label: 'The Inner Circle', href: '#offers' },
  { label: 'Book a Call', href: '#contact' },
]

const socials = [
  { label: 'Instagram', href: 'https://instagram.com/jamesharrisonwellbeing', icon: InstagramIcon },
  { label: 'LinkedIn', href: '#', icon: LinkedinIcon },
  { label: 'Facebook', href: '#', icon: FacebookIcon },
]

const accolades = [
  'MCA Outstanding Achievement Award 2016',
  'First Class Masters in Chiropractic',
  '4× Super Self Summit Speaker',
]

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-forest-deep text-primary-foreground">
      {/* Top decorative border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

      {/* Subtle background orb */}
      <div className="pointer-events-none absolute left-1/2 top-0 h-64 w-96 -translate-x-1/2 rounded-full bg-gold/5 blur-3xl" aria-hidden />

      <div className="relative mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <a href="#top">
              <p className="font-serif text-2xl font-bold text-white sm:text-3xl">
                Dr James Harrison
              </p>
              <p className="mt-0.5 font-serif text-xs font-medium tracking-[0.4em] text-gold">
                WELLBEING
              </p>
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              Helping professionals, entrepreneurs, and business owners overcome burnout and transform the way they live and lead.
            </p>

            {/* Accolades */}
            <div className="mt-8 space-y-2">
              {accolades.map((a) => (
                <div key={a} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-gold" />
                  <span className="text-xs text-white/50">{a}</span>
                </div>
              ))}
            </div>

            {/* Social links */}
            <div className="mt-8 flex gap-3">
              {socials.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white/50 transition-all hover:border-gold/50 hover:bg-gold/10 hover:text-gold"
                >
                  <Icon className="h-4.5 w-4.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden lg:col-span-1 lg:block" />

          {/* Quick links */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/55 transition-colors hover:text-white"
                  >
                    <span className="h-px w-0 bg-gold transition-all group-hover:w-4" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact / CTA */}
          <div className="lg:col-span-3">
            <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold">
              Connect
            </h3>
            <div className="mt-5 space-y-2">
              <p className="text-sm text-white/55">Based in Basingstoke, UK</p>
              <p className="text-sm text-white/55">@jamesharrisonwellbeing</p>
            </div>
            <a
              href="#contact"
              className="mt-8 inline-flex items-center justify-center rounded-xl bg-gold px-6 py-3 text-sm font-semibold text-forest shadow-lg shadow-gold/20 transition-all hover:bg-gold-light hover:shadow-xl hover:shadow-gold/25 hover:scale-[1.02]"
            >
              Book James →
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/5">
        <div className="mx-auto max-w-7xl px-5 py-5 lg:px-8">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:justify-between">
            <p className="text-xs text-white/30">
              &copy; {new Date().getFullYear()} Dr James Harrison Wellbeing. All rights reserved.
            </p>
            <p className="text-xs text-white/25">
              Registered with the General Chiropractic Council &middot; Basingstoke, UK
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
