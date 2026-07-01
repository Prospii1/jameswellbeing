'use client'

import type { ReactNode } from 'react'
import { motion, useReducedMotion, type Variants } from 'motion/react'

type Direction = 'up' | 'down' | 'left' | 'right' | 'none'

const offset: Record<Direction, { x?: number; y?: number }> = {
  up: { y: 28 },
  down: { y: -28 },
  left: { x: 40 },
  right: { x: -40 },
  none: {},
}

type RevealProps = {
  children: ReactNode
  className?: string
  direction?: Direction
  delay?: number
  duration?: number
  /** When true, children are staggered via RevealItem */
  stagger?: boolean
  as?: 'div' | 'section' | 'ul' | 'li' | 'span'
}

export function Reveal({
  children,
  className,
  direction = 'up',
  delay = 0,
  duration = 0.6,
  stagger = false,
  as = 'div',
}: RevealProps) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] as typeof motion.div

  const hidden = reduce
    ? { opacity: 0 }
    : { opacity: 0, ...offset[direction] }

  const variants: Variants = {
    hidden,
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: stagger
        ? { staggerChildren: 0.12, delayChildren: delay }
        : { duration, delay, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
    >
      {children}
    </MotionTag>
  )
}

type RevealItemProps = {
  children: ReactNode
  className?: string
  direction?: Direction
  as?: 'div' | 'li' | 'span'
}

export function RevealItem({
  children,
  className,
  direction = 'up',
  as = 'div',
}: RevealItemProps) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] as typeof motion.div

  const variants: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, ...offset[direction] },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
    },
  }

  return (
    <MotionTag className={className} variants={variants}>
      {children}
    </MotionTag>
  )
}
