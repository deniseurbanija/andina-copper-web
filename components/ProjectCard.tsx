'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import { type Project } from '@/lib/data'

interface Props {
  project: Project
  imagePosition: 'left' | 'right'
  index: number
}

export default function ProjectCard({ project, imagePosition, index }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const imageLeft = imagePosition === 'left'

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 60 }}
      transition={{ duration: 0.7, ease: 'easeOut', delay: index * 0.05 }}
      className="group grid grid-cols-1 lg:grid-cols-2 rounded-lg overflow-hidden shadow-2xl transition-all duration-300 hover:-translate-y-2"
      style={{
        background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = '0 8px 30px rgba(136, 198, 81, 0.25)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)'
      }}
    >
      {/* Image */}
      <div className={`relative h-64 lg:h-auto min-h-[320px] ${imageLeft ? 'lg:order-1' : 'lg:order-2'}`}>
        {/* Fallback gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#223573]/30 to-[#0a0a0a]" />
        <Image
          src={project.imageUrl}
          alt={`${project.name} project in ${project.location}, ${project.country}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 1024px) 100vw, 50vw"
        />
        {/* Country badge */}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm border border-white/10 rounded px-3 py-1.5">
          <span className="text-brand-green text-xs font-bold tracking-widest uppercase">
            {project.country}
          </span>
        </div>
      </div>

      {/* Content */}
      <div
        className={`flex flex-col justify-between p-8 lg:p-10 ${
          imageLeft ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        {/* Header */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <MapPin size={14} className="text-brand-green flex-shrink-0" />
            <span className="text-brand-green text-xs font-semibold tracking-widest uppercase">
              {project.location}
            </span>
          </div>

          <h3 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
            {project.name}
          </h3>

          <p className="text-base md:text-lg font-semibold text-gray-200 mb-6 leading-snug">
            {project.tagline}
          </p>

          {/* Highlights */}
          <ul className="space-y-3 mb-8" aria-label={`${project.name} highlights`}>
            {project.highlights.map((highlight, i) => (
              <li key={i} className="flex gap-3 text-sm text-gray-400 leading-relaxed">
                <span className="text-brand-green text-lg leading-none mt-0.5 flex-shrink-0">•</span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CTA */}
        <div>
          <Link
            href={project.link}
            className="group/btn inline-flex items-center gap-2 px-6 py-3 border-2 border-brand-green text-brand-green font-semibold text-sm uppercase tracking-widest rounded transition-all duration-300 hover:bg-brand-green hover:text-white"
          >
            Learn More
            <ArrowRight
              size={14}
              className="transition-transform duration-200 group-hover/btn:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </motion.article>
  )
}
