'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { projects } from '@/lib/data'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const titleRef = useRef<HTMLDivElement>(null)
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' })

  return (
    <section
      id="projects"
      className="bg-dark py-20 lg:py-28"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          ref={titleRef}
          initial={{ opacity: 0, y: 40 }}
          animate={titleInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-16 lg:mb-20"
        >
          <p className="text-brand-green text-sm font-semibold tracking-[0.2em] uppercase mb-4">
            Portfolio
          </p>
          <h2
            id="projects-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
          >
            Our Projects
          </h2>
          <div className="w-16 h-px bg-brand-green mx-auto mb-6" />
          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Advancing copper discoveries across South America&apos;s most prolific mineral belts,
            from the Andes to the Chilean coast.
          </p>
        </motion.div>

        {/* Project cards */}
        <div className="flex flex-col gap-12 lg:gap-16">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              imagePosition={index % 2 === 0 ? 'left' : 'right'}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
