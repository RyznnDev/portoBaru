'use client'

import Image, { type StaticImageData } from 'next/image'
import { useEffect, useState, type ReactNode } from 'react'
import { motion } from 'motion/react'
import {
  LuAward,
  LuFolder,
  LuFilm,
  LuMusic,
  LuHeart,
  LuArrowLeft,
  LuX,
} from 'react-icons/lu'
import { useLang, type Localized } from '@/app/use-lang'
import { usePrefersReducedMotion } from '@/app/use-prefers-reduced-motion'
import { VIEWPORT, staggerVariants, useDirectionalVariants, useScrollDirection, zoomVariants } from './motion-variants'
import hacksawRidge from '@/app/assets/favorit/film/Hacksaw Ridge.webp'
import breakingBad from '@/app/assets/favorit/film/Breaking Bad.webp'
import interstellar from '@/app/assets/favorit/film/Interstellar.webp'
import oppenheimer from '@/app/assets/favorit/film/Oppenheimer.webp'
import theBoys from '@/app/assets/favorit/film/The Boys.webp'
import pacificRim from '@/app/assets/favorit/film/Pasific Rim.webp'
import projectHailMary from '@/app/assets/favorit/film/Project Hail Mary.webp'
import theMentalist from '@/app/assets/favorit/film/The Mentalist.webp'
import album18 from '@/app/assets/favorit/musik/18.jpg'
import album33x from '@/app/assets/favorit/musik/33x.jpg'
import backToFriends from '@/app/assets/favorit/musik/back to friends.jpg'
import december from '@/app/assets/favorit/musik/December.jpg'
import everythingUAre from '@/app/assets/favorit/musik/everything u are.jpeg'
import gemilang from '@/app/assets/favorit/musik/Gemilang.jpg'
import jakartaHariIni from '@/app/assets/favorit/musik/Jakarta hari ini.jpg'
import nina from '@/app/assets/favorit/musik/Nina.jpg'
import rumahKerumah from '@/app/assets/favorit/musik/Rumah Kerumah.jpeg'
import theCure from '@/app/assets/favorit/musik/The cure.jpg'
import type { ApiCertificate, ApiFavorite, ApiProject } from '@/lib/api'
import '../app/gallery.css'

const HEADER_VARIANTS = zoomVariants(0.8, 0.6)
const GRID_VARIANTS = staggerVariants(0.2)
const FOLDER_VARIANTS = zoomVariants(0.7, 0.45)

const GALLERY_DATA = {
  certificate: [] as GalleryItem[],
  project: [] as GalleryItem[],
  favorit: [] as GalleryItem[],
  film: [
    { id: 'fil1', title: { id: 'Hacksaw Ridge', en: 'Hacksaw Ridge' }, src: hacksawRidge },
    { id: 'fil2', title: { id: 'Breaking Bad', en: 'Breaking Bad' }, src: breakingBad },
    { id: 'fil3', title: { id: 'Interstellar', en: 'Interstellar' }, src: interstellar },
    { id: 'fil4', title: { id: 'Oppenheimer', en: 'Oppenheimer' }, src: oppenheimer },
    { id: 'fil5', title: { id: 'The Boys', en: 'The Boys' }, src: theBoys },
    { id: 'fil6', title: { id: 'Pasific Rim', en: 'Pasific Rim' }, src: pacificRim },
    { id: 'fil7', title: { id: 'Project Hail Mary', en: 'Project Hail Mary' }, src: projectHailMary },
    { id: 'fil8', title: { id: 'The Mentalist', en: 'The Mentalist' }, src: theMentalist },
  ] as GalleryItem[],
  musik: [
    { id: 'm1', title: { id: '18', en: '18' }, src: album18 },
    { id: 'm2', title: { id: '33x', en: '33x' }, src: album33x },
    { id: 'm3', title: { id: 'back to friends', en: 'back to friends' }, src: backToFriends },
    { id: 'm4', title: { id: 'December', en: 'December' }, src: december },
    { id: 'm5', title: { id: 'everything u are', en: 'everything u are' }, src: everythingUAre },
    { id: 'm6', title: { id: 'Gemilang', en: 'Gemilang' }, src: gemilang },
    { id: 'm7', title: { id: 'Jakarta hari ini', en: 'Jakarta hari ini' }, src: jakartaHariIni },
    { id: 'm8', title: { id: 'Nina', en: 'Nina' }, src: nina },
    { id: 'm9', title: { id: 'Rumah Kerumah', en: 'Rumah Kerumah' }, src: rumahKerumah },
    { id: 'm10', title: { id: 'The cure', en: 'The cure' }, src: theCure },
  ] as GalleryItem[],
  hobi: [] as GalleryItem[],
}

// Folder definitions
type FolderId = 'certificate' | 'project' | 'favorit' | 'film' | 'musik' | 'hobi'

type FolderDef = {
  id: FolderId
  name: Localized
  desc: Localized
  icon: ReactNode
  parent?: FolderId
}

type GalleryItem = {
  id: string
  title: Localized
  src: string | StaticImageData
}

// Folder structure
const FOLDERS: FolderDef[] = [
  {
    id: 'certificate',
    name: { id: 'Certificate', en: 'Certificates' },
    desc: { id: 'Sertifikat & pencapaian', en: 'Certificates & achievements' },
    icon: <LuAward />,
  },
  {
    id: 'project',
    name: { id: 'Project', en: 'Projects' },
    desc: { id: 'Proyek yang pernah dibuat', en: 'Projects I have built' },
    icon: <LuFolder />,
  },
  {
    id: 'favorit',
    name: { id: 'Favorit', en: 'Favorites' },
    desc: { id: 'Hal-hal yang saya suka', en: 'Things I love' },
    icon: <LuHeart />,
  },
  {
    id: 'film',
    name: { id: 'Film', en: 'Films' },
    desc: { id: 'Film favorit', en: 'Favorite films' },
    icon: <LuFilm />,
    parent: 'favorit',
  },
  {
    id: 'musik',
    name: { id: 'Musik', en: 'Music' },
    desc: { id: 'Musik favorit', en: 'Favorite music' },
    icon: <LuMusic />,
    parent: 'favorit',
  },
  {
    id: 'hobi',
    name: { id: 'Hobi', en: 'Hobbies' },
    desc: { id: 'Hobi & kegiatan', en: 'Hobbies & activities' },
    icon: <LuHeart />,
    parent: 'favorit',
  },
]

const FOLDER_MAP = Object.fromEntries(FOLDERS.map((f) => [f.id, f])) as Record<FolderId, FolderDef>

// Item mapping: folder id -> its items
const DEFAULT_FOLDER_ITEMS: Record<FolderId, GalleryItem[]> = {
  certificate: GALLERY_DATA.certificate,
  project: GALLERY_DATA.project,
  favorit: GALLERY_DATA.favorit,
  film: GALLERY_DATA.film,
  musik: GALLERY_DATA.musik,
  hobi: GALLERY_DATA.hobi,
}

function FolderIcon({ folder, previews }: { folder: FolderDef; previews: GalleryItem['src'][] }) {
  return (
    <div className="g-folder" aria-hidden="true">
      <div className="g-folder-back">
        <span className="g-folder-tab" />
      </div>
      {previews.length > 0 ? (
        previews.slice(0, 3).map((src, i) => (
          <div
            key={i}
            className={`g-folder-paper g-folder-paper--${'abc'[i]} g-folder-paper--image`}
          >
            <Image src={src} alt="" fill sizes="100px" style={{ objectFit: 'cover' }} />
          </div>
        ))
      ) : (
        <>
          <div className="g-folder-paper g-folder-paper--a" />
          <div className="g-folder-paper g-folder-paper--b" />
          <div className="g-folder-paper g-folder-paper--c" />
        </>
      )}
      <div className="g-folder-front">
        <span className="g-folder-glyph">{folder.icon}</span>
      </div>
    </div>
  )
}

// Main component
type Props = { projects?: ApiProject[]; certificates?: ApiCertificate[]; favorites?: ApiFavorite[] }
export function GallerySection({ projects = [], certificates = [], favorites = [] }: Props) {
  const lang = useLang()
  const reduce = usePrefersReducedMotion()
  const direction = useScrollDirection()
  const headerVariants = useDirectionalVariants(HEADER_VARIANTS, direction, reduce)
  const gridVariants = useDirectionalVariants(GRID_VARIANTS, direction, reduce)
  const folderVariants = useDirectionalVariants(FOLDER_VARIANTS, direction, reduce)
  const t = COPY[lang]
  const apiFolderItems: Record<FolderId, GalleryItem[]> = {
    certificate: certificates.length ? certificates.map((c) => ({ id: String(c.id), title: { id: c.title, en: c.title_en || c.title }, src: (c.thumbnail || c.image || '/images/next.svg') as string })) : DEFAULT_FOLDER_ITEMS.certificate,
    project: projects.length ? projects.map((p) => ({ id: String(p.id), title: { id: p.title, en: p.title_en || p.title }, src: (p.thumbnail || p.image || '/images/next.svg') as string })) : DEFAULT_FOLDER_ITEMS.project,
    favorit: [],
    film: favorites.filter(f => f.category === 'film').length ? favorites.filter(f => f.category === 'film').map((f) => ({ id: String(f.id), title: { id: f.title, en: f.title_en || f.title }, src: (f.thumbnail || f.image || '/images/next.svg') as string })) : DEFAULT_FOLDER_ITEMS.film,
    musik: favorites.filter(f => f.category === 'musik').length ? favorites.filter(f => f.category === 'musik').map((f) => ({ id: String(f.id), title: { id: f.title, en: f.title_en || f.title }, src: (f.thumbnail || f.image || '/images/next.svg') as string })) : DEFAULT_FOLDER_ITEMS.musik,
    hobi: favorites.filter(f => f.category === 'hobi').length ? favorites.filter(f => f.category === 'hobi').map((f) => ({ id: String(f.id), title: { id: f.title, en: f.title_en || f.title }, src: (f.thumbnail || f.image || '/images/next.svg') as string })) : DEFAULT_FOLDER_ITEMS.hobi,
  }
  const [path, setPath] = useState<FolderId[]>([])
  const [selected, setSelected] = useState<GalleryItem | null>(null)
  const [panelKey, setPanelKey] = useState(0)

  const current = path[path.length - 1] ?? null

  const openFolder = (id: FolderId) => {
    setPath((prev) => [...prev, id])
    setPanelKey((k) => k + 1)
  }

  const goBack = () => {
    setPath((prev) => prev.slice(0, -1))
    setPanelKey((k) => k + 1)
  }

  const navigateTo = (index: number) => {
    if (index < 0) setPath([])
    else setPath((prev) => prev.slice(0, index + 1))
    setPanelKey((k) => k + 1)
  }

  const visibleFolders = FOLDERS.filter((f) => (current ? f.parent === current : !f.parent))
  const items = current && current !== 'favorit' ? apiFolderItems[current] ?? [] : []
  const showFolders = visibleFolders.length > 0
  const kind = current && current !== 'favorit' ? t.kind[current] : ''
  const mediaVariant = current === 'film' ? 'poster' : current === 'musik' ? 'square' : ''

  const handleFolderClick = (folderId: FolderId) => {
    openFolder(folderId)
  }

  useEffect(() => {
    const onOpen = (e: Event) => {
      const folder = (e as CustomEvent<FolderId>).detail
      if (!folder) return
      setPath([folder])
      setSelected(null)
      setPanelKey((k) => k + 1)
      document.getElementById('galeri')?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }
    window.addEventListener('open-gallery-folder', onOpen)
    return () => window.removeEventListener('open-gallery-folder', onOpen)
  }, [reduce])

  return (
    <section id="galeri" className="g-section" aria-labelledby="gallery-title">
      <div className="g-container">
        <motion.header
          className="g-header"
          initial={reduce ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT}
        >
          <motion.div variants={headerVariants}>
            <h2 id="gallery-title" className="g-title">{t.title}</h2>
            <p className="g-subtitle">{t.subtitle}</p>
          </motion.div>
        </motion.header>

        {path.length > 0 && (
          <div className="g-toolbar">
            <div className="g-toolbar-left">
              <button type="button" className="g-back" onClick={goBack}>
                <LuArrowLeft aria-hidden="true" />
                <span>{t.back}</span>
              </button>
              <nav className="g-breadcrumb" aria-label={t.breadcrumbAria}>
                <button type="button" className="g-crumb" onClick={() => navigateTo(-1)}>
                  {t.crumbRoot}
                </button>
                {path.map((id, index) => (
                  <span key={id} className="g-crumb-wrap">
                    <span className="g-crumb-sep" aria-hidden="true">/</span>
                    <button
                      type="button"
                      className={`g-crumb${index === path.length - 1 ? ' is-current' : ''}`}
                      onClick={() => navigateTo(index)}
                      aria-current={index === path.length - 1 ? 'page' : undefined}
                    >
                      {FOLDER_MAP[id].name[lang]}
                    </button>
                  </span>
                ))}
              </nav>
            </div>
          </div>
        )}

        <motion.div
          key={panelKey}
          className="g-panel"
          initial={reduce ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT}
          variants={gridVariants}
        >
          {showFolders && (
            <div className="g-folder-grid">
              {visibleFolders.map((folder) => (
                <motion.button
                  key={folder.id}
                  type="button"
                  className="g-folder-btn group"
                  onClick={() => handleFolderClick(folder.id)}
                  data-folder={folder.id}
                  variants={folderVariants}
                  whileHover={reduce ? undefined : { y: -4 }}
                >
                  <FolderIcon
                    folder={folder}
                    previews={
                      folder.id === 'film' || folder.id === 'musik' || folder.id === 'project' || folder.id === 'certificate' || folder.id === 'hobi'
                        ? apiFolderItems[folder.id].slice(0, 3).map((item) => item.src)
                        : []
                    }
                  />
                  <span className="g-folder-name">{folder.name[lang]}</span>
                  <span className="g-folder-desc">{folder.desc[lang]}</span>
                </motion.button>
              ))}
            </div>
          )}

          {items.length > 0 && current && (
            <div className={`g-items g-items--${current}`}>
              {items.map((item, i) => (
                <div key={item.id} className="g-item-wrap" style={{ animationDelay: `${i * 60}ms` }}>
                  <ItemCard item={item} kind={kind} onOpen={setSelected} />
                </div>
              ))}
            </div>
          )}

          {!showFolders && items.length === 0 && (
            <p className="g-empty">{t.empty}</p>
          )}
        </motion.div>
      </div>

      {selected && current && (
        <DetailModal
          item={selected}
          kind={kind}
          variant={mediaVariant}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  )
}

// Item card component
function ItemCard({
  item,
  kind,
  onOpen,
}: {
  item: GalleryItem
  kind: string
  onOpen: (item: GalleryItem) => void
}) {
  const lang = useLang()

  return (
    <button type="button" className="g-item" onClick={() => onOpen(item)}>
      <div className="g-item-media">
        <Image
          src={item.src}
          alt={item.title[lang]}
          fill
          sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 33vw"
          style={{ objectFit: 'cover' }}
        />
      </div>
      <div className="g-item-body">
        <h3 className="g-item-title">{item.title[lang]}</h3>
        <p className="g-item-meta">{kind}</p>
      </div>
    </button>
  )
}

function DetailModal({
  item,
  kind,
  variant,
  onClose,
}: {
  item: GalleryItem
  kind: string
  variant: string
  onClose: () => void
}) {
  const lang = useLang()
  const t = COPY[lang]

  return (
    <div className="g-modal" role="dialog" aria-modal="true" aria-label={item.title[lang]}>
      <button type="button" className="g-modal-backdrop" aria-label={t.closeDetail} onClick={onClose} />
      <div className={`g-modal-panel${variant ? ` g-modal-panel--${variant}` : ''}`}>
        <button type="button" className="g-modal-close" onClick={onClose} aria-label={t.close}>
          <LuX />
        </button>
        <div className={`g-modal-media${variant ? ` g-modal-media--${variant}` : ''}`}>
          <Image
            src={item.src}
            alt={item.title[lang]}
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
            style={{ objectFit: variant ? 'contain' : 'cover' }}
          />
        </div>
        <div className="g-modal-body">
          <p className="g-modal-kind">{kind}</p>
          <h3 className="g-modal-title">{item.title[lang]}</h3>
        </div>
      </div>
    </div>
  )
}

// COPY translations
const COPY = {
  id: {
    title: 'Koleksi',
    subtitle: 'Karya, pencapaian, dan hal yang saya suka.',
    back: 'Kembali',
    crumbRoot: 'Koleksi',
    breadcrumbAria: 'Breadcrumb',
    closeDetail: 'Tutup detail',
    close: 'Tutup',
    empty: 'Belum ada koleksi di folder ini.',
    demo: 'Demo',
    hobiMeta: 'Hobi',
    hobiDetail: 'Kegiatan yang saya nikmati.',
    kind: {
      certificate: 'Sertifikat',
      project: 'Proyek',
      film: 'Film',
      musik: 'Musik',
      hobi: 'Hobi',
    },
  },
  en: {
    title: 'Collection',
    subtitle: 'Works, achievements, and things I love.',
    back: 'Back',
    crumbRoot: 'Collection',
    breadcrumbAria: 'Breadcrumb',
    closeDetail: 'Close details',
    close: 'Close',
    empty: 'No items in this folder yet.',
    demo: 'Demo',
    hobiMeta: 'Hobby',
    hobiDetail: 'An activity I enjoy.',
    kind: {
      certificate: 'Certificate',
      project: 'Project',
      film: 'Film',
      musik: 'Music',
      hobi: 'Hobby',
    },
  },
} as const