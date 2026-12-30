'use client'
import { motion } from 'motion/react'

export function ProjectCard({ title, description }: { title: string; description: string }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02 }}
      className="rounded-xl border p-6"
    >
      <h2 className="text-xl font-bold">{title}</h2>
      <p>{description}</p>
    </motion.article>
  )
}
