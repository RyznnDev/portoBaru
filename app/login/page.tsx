import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'

async function login(form: FormData) {
  'use server'
  const supabase = await createClient()
  const { error } = await supabase.auth.signInWithPassword({
    email: String(form.get('email')),
    password: String(form.get('password')),
  })
  redirect(error ? '/login' : '/admin')
}

export default function Login() {
  return (
    <form action={login} className="mx-auto mt-20 flex max-w-xs flex-col gap-3">
      <input name="email" type="email" placeholder="Email" required className="border p-2" />
      <input name="password" type="password" placeholder="Password" required className="border p-2" />
      <button className="border p-2">Masuk</button>
    </form>
  )
}
