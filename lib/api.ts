export type ApiProject = {
  id: number
  title: string
  title_en?: string | null
  description?: string | null
  description_en?: string | null
  thumbnail?: string | null
  image?: string | null
  url?: string | null
  tags?: string | null
  sort_order?: number
}

export type ApiCertificate = {
  id: number
  title: string
  title_en?: string | null
  issuer?: string | null
  issuer_en?: string | null
  description?: string | null
  description_en?: string | null
  issued_at?: string | null
  credential_url?: string | null
  thumbnail?: string | null
  image?: string | null
  sort_order?: number
}

export type ApiFavorite = {
  id: number
  title: string
  title_en?: string | null
  category: 'film' | 'musik' | 'hobi'
  description?: string | null
  description_en?: string | null
  thumbnail?: string | null
  image?: string | null
  url?: string | null
  sort_order?: number
}

export type ApiProfile = {
  id: number
  brand_name?: string | null
  headline_role?: string | null
  headline_role_en?: string | null
  availability_text?: string | null
  availability_text_en?: string | null
  hero_description?: string | null
  hero_description_en?: string | null
  about_text?: string | null
  about_text_en?: string | null
  photo_path?: string | null
  photo_thumb_path?: string | null
  stat_projects?: number | null
  stat_years?: number | null
  stat_certs?: number | null
}

export type ApiEducation = {
  id: number
  school: string
  major: string
  major_en?: string | null
  description?: string | null
  description_en?: string | null
  period: string
  period_en?: string | null
  side: 'left' | 'right'
  icon: string
  photo?: string | null
  photo_alt?: string | null
  photo_alt_en?: string | null
  sort_order?: number
}

export type ApiTool = {
  id: number
  name: string
  icon?: string | null
  description: string
  description_en?: string | null
  color?: string | null
  sort_order?: number
}

export type ApiTechStack = {
  id: number
  name: string
  icon?: string | null
  description: string
  description_en?: string | null
  color?: string | null
  sort_order?: number
}

export type ApiSocialLink = {
  id: number
  platform: string
  url: string
  icon?: string | null
  sort_order?: number
}

export type ApiContactInfo = {
  id: number
  email?: string | null
  whatsapp?: string | null
  note?: string | null
  note_en?: string | null
}

type Paginated<T> = { data: T[] }

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000').replace(/\/$/, '')

async function get<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_BASE}${path}`, { next: { revalidate: 60 } })
    if (!res.ok) return fallback
    return (await res.json()) as T
  } catch {
    return fallback
  }
}

export async function getProfile() {
  return get<ApiProfile | null>('/api/profile', null)
}
export async function getEducations() {
  return get<ApiEducation[]>('/api/educations', [])
}
export async function getTools() {
  return get<ApiTool[]>('/api/tools', [])
}
export async function getTechStacks() {
  return get<ApiTechStack[]>('/api/tech-stacks', [])
}
export async function getSocialLinks() {
  return get<ApiSocialLink[]>('/api/social-links', [])
}
export async function getContactInfo() {
  return get<ApiContactInfo | null>('/api/contact-info', null)
}
export async function getProjects() {
  const data = await get<Paginated<ApiProject>>('/api/projects?per_page=12', { data: [] })
  return data.data ?? []
}
export async function getCertificates() {
  const data = await get<Paginated<ApiCertificate>>('/api/certificates?per_page=12', { data: [] })
  return data.data ?? []
}
export async function getFavorites() {
  const data = await get<Paginated<ApiFavorite>>('/api/favorites?per_page=24', { data: [] })
  return data.data ?? []
}

export async function getPortfolioContent() {
  const [profile, educations, tools, techStacks, socialLinks, contactInfo, projects, certificates, favorites] =
    await Promise.all([
      getProfile(),
      getEducations(),
      getTools(),
      getTechStacks(),
      getSocialLinks(),
      getContactInfo(),
      getProjects(),
      getCertificates(),
      getFavorites(),
    ])

  return { profile, educations, tools, techStacks, socialLinks, contactInfo, projects, certificates, favorites }
}

export type PortfolioContent = Awaited<ReturnType<typeof getPortfolioContent>>
