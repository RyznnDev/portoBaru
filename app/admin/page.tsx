import { Suspense } from 'react'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

async function save(form: FormData) {
  'use server'
  const supabase = await createClient()
  const id = String(form.get('id') ?? '')
  const data = {
    title: String(form.get('title')),
    description: String(form.get('description')),
  }
  const { error } = id
    ? await supabase.from('projects').update(data).eq('id', id)
    : await supabase.from('projects').insert(data)
  if (error) throw new Error(error.message)
  revalidatePath('/')
  revalidatePath('/admin')
}

async function remove(form: FormData) {
  'use server'
  const supabase = await createClient()
  const { error } = await supabase.from('projects').delete().eq('id', String(form.get('id')))
  if (error) throw new Error(error.message)
  revalidatePath('/')
  revalidatePath('/admin')
}

async function AdminContent() {
  const supabase = await createClient()
  const { data: auth } = await supabase.auth.getClaims()
  if (!auth?.claims) redirect('/login')
  const { data: projects } = await supabase.from('projects').select().order('created_at')

  return (
    <main className="mx-auto max-w-xl space-y-4 p-6">
      {[...(projects ?? []), null].map((p) => (
        <form key={p?.id ?? 'baru'} action={save} className="flex flex-col gap-2 border p-3">
          <input type="hidden" name="id" value={p?.id ?? ''} />
          <input name="title" defaultValue={p?.title} placeholder="Judul" required className="border p-2" />
          <textarea name="description" defaultValue={p?.description} placeholder="Deskripsi" className="border p-2" />
          <button className="border p-2">{p ? 'Simpan' : 'Tambah'}</button>
          {p && <button formAction={remove} className="border p-2">Hapus</button>}
        </form>
      ))}
    </main>
  )
}

export default function Admin() {
  return (
    <Suspense>
      <AdminContent />
    </Suspense>
  )
}
