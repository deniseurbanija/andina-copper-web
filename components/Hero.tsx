'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import StockTicker from './StockTicker'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col" aria-label="Hero section">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-andina.jpeg"
          alt="Andina Copper — Andean landscape"
          fill
          priority
          quality={90}
          className="object-cover"
          sizes="100vw"
        />
        {/* Dark overlay for readability */}
        <div className="absolute inset-0 bg-black/60" />
        {/* Subtle blue-tinted gradient from bottom */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(34,53,115,0.6) 0%, transparent 50%)',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Stock ticker — top right */}
        <div className="flex justify-end pt-24 lg:pt-28 px-4 md:px-6 lg:px-8 max-w-7xl mx-auto w-full">
          <StockTicker />
        </div>

        {/* Hero text — centered */}
        <div className="flex-1 flex flex-col items-center justify-center text-center px-4 md:px-6 py-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="max-w-4xl"
          >
            {/* Eyebrow label */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-brand-green text-sm md:text-base font-semibold tracking-[0.2em] uppercase mb-6"
            >
              TSXV: ANDC &nbsp;|&nbsp; OTCQX: ANDC
            </motion.p>

            {/* Main headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6"
            >
              Exploring for the{' '}
              <span
                style={{
                  background: 'linear-gradient(135deg, #88c651 0%, #223573 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Next Generation
              </span>{' '}
              of Andean Copper Giants
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-lg md:text-xl text-white/75 mb-10 max-w-2xl mx-auto leading-relaxed"
            >
              Rapidly advancing new discoveries across South America
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/investors/presentation"
                className="group inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white font-semibold text-sm uppercase tracking-widest rounded hover:bg-white hover:text-dark transition-all duration-300"
              >
                Corporate Presentation
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/projects/piuquenes-argentina"
                className="group inline-flex items-center gap-2 px-8 py-4 border-2 border-brand-green text-brand-green font-semibold text-sm uppercase tracking-widest rounded hover:bg-brand-green hover:text-white transition-all duration-300"
              >
                Our Projects
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="flex justify-center pb-8"
        >
          <div className="flex flex-col items-center gap-2 text-white/40">
            <span className="text-xs tracking-widest uppercase">Scroll</span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
