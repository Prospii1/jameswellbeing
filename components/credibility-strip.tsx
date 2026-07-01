import { GraduationCap, Award, Trophy, Medal, ShieldCheck, Star } from 'lucide-react'

const credentials = [
  { icon: Star, label: '4× Super Self Summit Speaker' },
  { icon: Award, label: 'MCA Outstanding Achievement Award' },
  { icon: GraduationCap, label: 'McTimoney College Tutor' },
  { icon: ShieldCheck, label: 'Expert Witness for the Chiropractic Profession' },
  { icon: Trophy, label: "MCA Chair's Special Award" },
  { icon: Medal, label: 'Bronnie Herbertson Prize' },
  { icon: GraduationCap, label: 'First Class Masters in Chiropractic' },
  { icon: Award, label: 'IFCO Scholarship for Chiropractic Leaders' },
  { icon: ShieldCheck, label: 'Registered with General Chiropractic Council' },
]

// Double the array so the marquee loops seamlessly
const doubled = [...credentials, ...credentials]

export function CredibilityStrip() {
  return (
    <section className="overflow-hidden border-y border-border/60 bg-secondary py-12">
      <p className="mb-8 text-center text-[10px] font-semibold tracking-[0.3em] text-primary/60 uppercase">
        Recognised &amp; Trusted By
      </p>
      <div className="relative">
        {/* Left/right edge fade */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-secondary to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-secondary to-transparent" />

        <div className="flex w-max animate-marquee items-center gap-0">
          {doubled.map(({ icon: Icon, label }, i) => (
            <div
              key={i}
              className="mx-8 flex shrink-0 items-center gap-3 rounded-full border border-border/70 bg-card px-6 py-3 shadow-sm"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/8 text-gold">
                <Icon className="h-4 w-4" />
              </span>
              <span className="whitespace-nowrap text-sm font-medium text-foreground/80">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
