import { Suspense } from 'react'
import { createClient } from '@/lib/supabase/server'
import { Hero } from './hero'
import { StatsSection } from './stats'
import { ProjectCard } from './project-card'

async function Projects() {
  const supabase = await createClient()
  const { data: projects } = await supabase.from('projects').select().order('created_at')

  return projects?.map((p) => <ProjectCard key={p.id} {...p} />)
}

export default function Home() {
  return (
    <>
      <Hero />
      <StatsSection />
      <main id="karya" className="mx-auto grid w-full max-w-5xl gap-6 px-6 py-24">
        <div className="mb-4">
          <p className="text-sm tracking-[0.18em] text-zinc-500 uppercase">Karya pilihan</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight">Proyek yang pernah saya bangun.</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <Suspense>
            <Projects />
          </Suspense>
        </div>
      </main>
    </>
  )
}
