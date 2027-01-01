# Portofolio Ryan Eka Faizal

Website portofolio pribadi: mahasiswa Informatika dengan minat di cyber security dan software engineering.

## Teknologi
Next.js 16 (App Router), TypeScript, Tailwind CSS, GSAP, Motion, react-icons, Supabase

## Menjalankan di lokal
1. `npm install`
2. Buat `.env.local` berisi URL dan key Supabase
3. `npm run dev`, lalu buka http://localhost:3000

## Urutan section (`app/page.tsx`)
`Hero` (`#beranda`) → `TentangSection` (`#tentang`) → `LogoSlider` → `EducationSection` (`#pendidikan`) → `GallerySection` (`#galeri`) → `ContactSection` (`#kontak`).

Navigasi tetap di `app/hero.tsx` memakai item `beranda`, `tentang`, `pendidikan`, `galeri`, `kontak`, dengan indikator aktif ungu (`--accent-grad`). Klik nav memindahkan indikator, memperbarui hash lewat `replaceState`, lalu melakukan scroll halus dengan kunci sementara agar posisi scroll tidak menggeser indikator di tengah transisi. Untuk `tentang`, scroll dipusatkan pada `.about-layout`; untuk `pendidikan`, targetnya `#pendidikan-header` (`scroll-margin-top: 96px`). `scroll-behavior: smooth` ada di `app/globals.css` dan `data-scroll-behavior="smooth"` di `<html>` (`app/layout.tsx`). `prefers-reduced-motion` memakai `auto`.

Bahasa (`id`/`en`) dibaca dari `localStorage` lewat `useLang()` (`app/use-lang.ts`); tema (`dark`/`light`) dari `localStorage` lewat `data-theme` pada `<html>`.

## Section "Tentang" (`#tentang`)
Dirender oleh `components/TentangSection.tsx` dengan gaya di `app/about.css`.

### Tata letak & warna
- `min-height: 100svh`, konten di tengah; kontainer `max-width: 1200px`, padding horizontal `clamp(24px, 5vw, 64px)`.
- Grid dua kolom `minmax(0, 320px) minmax(0, 1fr)` (foto di kiri, informasi di kanan); pada `<= 900px` bertumpuk satu kolom.
- Kartu foto memakai `foto1.jpeg` dan `foto2.jpeg` dari `app/assets/` dengan efek tumpuk; tab `Tools` / `Tech Stack` menampilkan 3 kartu skill di bawah deskripsi.
- Palet gelap: kartu `#0d0d11`, tepi `#1f1f26`, label `#a1a1aa`, teks `#ffffff`, aksen `#c084fc`; mode terang memakai kartu `#ffffff`, tepi `#e4e4e7`, teks `#111114`.

### Interaksi
- **Animasi masuk berulang (hanya dari atas):** foto, header, dan kartu memakai `initial="hidden"` + `whileInView="visible"` dengan `viewport={{ once: false, amount: 0.2 }}` pada wrapper yang diam, lalu menganimasikan child-nya; variant `visible` hanya ber-animasi saat scroll turun (`scrollDownRef`), sehingga animasi berulang tiap kali section masuk layar dari atas. Saat scroll naik dari bawah, elemen langsung tampil penuh tanpa animasi (tidak menghilang); reset ke `hidden` juga hanya terjadi saat keluar layar ke atas. Pergantian tab tetap memaksa kartu tampil. `prefers-reduced-motion` mematikan seluruh perpindahan.
- **Foto:** saat masuk layar, `.about-photo-stack` membesar `scale: 0.85 → 1` dan `opacity: 0 → 1` selama `0.8s ease-out`; klik/geser (swipe) atau Enter/Space tetap menukar foto depan dengan animasi `0.7s`, hover/focus menampilkan sorotan radial lewat `--px`/`--py`.
- **Header:** `ABOUT ME` dan judul dibungkus satu `motion.div` yang bergeser `x: -60 → 0`, `opacity: 0 → 1` selama `0.6s ease-out` bersamaan (tanpa delay/stagger).
- **Deskripsi:** teks dipecah per kata (`.about-desc-word`); `ScrollTrigger` dengan `scrub: 0.4` dan `stagger` menggerakkan `opacity` tiap kata dari `0.12` ke `1` berurutan dari kiri ke kanan saat scroll (putih di tema gelap, `#111114` di tema terang). `prefers-reduced-motion` menampilkan seluruh kata penuh tanpa animasi.
- **Tab & kartu:** indikator tab ungu mengikuti lebar/posisi tab aktif; keyboard panah kiri/kanan berpindah tab. Saat masuk layar, 3 kartu muncul berurutan (`staggerChildren: 0.15s`, `scale: 0.8 → 1`, `opacity: 0 → 1`). Pergantian tab memakai `AnimatePresence mode="wait"` dengan `key={activeTab}`: ke `Tech Stack` kartu lama keluar kiri (`x: -40`) dan baru masuk dari kanan (`x: 40 → 0`) berurutan; kembali ke `Tools` arahnya dibalik. `overflow-x: clip` pada `.about-section` mencegah scrollbar horizontal.
- **Hero terminal (`components/TiltCard.tsx`):** miring 3D mengikuti kursor mouse, maks. `9°`, `120ms ease-out` saat mengikuti dan `700ms ease-out` saat kembali. `prefers-reduced-motion` mematikan kemiringan.
- **Hero foto utama:** tanpa efek hover scale; jejak serat foto mengikuti kursor lewat canvas di `app/hero.tsx`.

### Cara mengubah isi
Edit `TOOL_ITEMS`, `STACK_ITEMS`, dan `COPY` di `components/TentangSection.tsx`. Sudut/kecepatan miring terminal ada di `MAX_TILT_DEG`, `RETURN_DURATION_MS`, `FOLLOW_DURATION_MS` (`components/TiltCard.tsx`) atau prop `maxTilt`.

## Section "Logo Slider"
`components/LogoSlider.tsx` + `app/logo-slider.css`: marquee dua grup ikon `react-icons/si` (`ls-scroll` 44s linear infinite, mask tepi kiri/kanan). Hover menghentikan laju animasi secara halus lewat `animation.playbackRate`; `prefers-reduced-motion` mematikan animasi dan mengizinkan scroll horizontal. Tambah ikon lewat array `LOGOS`.

## Section "Pendidikan" (`#pendidikan`)
`components/EducationSection.tsx` + `components/EducationSection.css`, dengan timeline SVG + GSAP `ScrollTrigger` di `components/EducationTimeline.tsx`.
- Klik nav "Pendidikan" mengarah ke `#pendidikan-header` (`block: 'start'`, `scroll-margin-top: 96px`) agar label, judul, dan deskripsi tampil utuh di bawah nav tetap (`top: 20px`, `height: 46px`).
- Garis vertikal di tengah tergambar bertahap lewat `strokeDashoffset` dengan titik bercahaya (`#edu-dot-glow`); pada `<= 768px` garis dan badge pindah ke kiri (`x = 28px`).
- Tiga jenjang berselang-seling (`01 SMP` kanan, `02 SMA` kiri, `03 Perguruan Tinggi` kanan), masing-masing dengan ikon, nama sekolah, periode, dan deskripsi.
- **Tombol "Lihat":** membuka/tutup galeri foto di bawah kartu lewat transisi `grid-template-rows`; foto digeser dengan `‹`/`›` atau indikator titik, lalu `ScrollTrigger.refresh()` menyinkronkan garis. `prefers-reduced-motion` menampilkan isi secara statis.
- **Cara mengubah isi:** edit array `LEVELS` di `components/EducationTimeline.tsx`.

## Section "Koleksi" (`#galeri`)
`components/GallerySection.tsx` + `app/gallery.css`: penjelajah folder bertingkat (`Certificate`, `Project`, `Favorit` → `Film`, `Musik`, `Hobi`) dengan toolbar kembali, breadcrumb, pratinjau gambar pada ikon folder, dan modal detail saat item diklik.
- Folder kosong menampilkan pesan `g-empty`; isi saat ini terisi pada `Film` (8 item) dan `Musik` (10 item) dari `app/assets/favorit/`, sementara `Certificate`, `Project`, `Favorit`, dan `Hobi` masih kosong.
- `prefers-reduced-motion` mematikan animasi masuk kartu/folder.
- **Cara mengubah isi:** edit `GALLERY_DATA`, `FOLDERS`, `FOLDER_ITEMS`, dan `COPY` di `components/GallerySection.tsx`.

## Section "Kontak" (`#kontak`)
`components/ContactSection.tsx` + `components/ContactSection.css`: kartu email (`mailto:`) dengan tombol salin alamat, serta daftar tautan media sosial (GitHub, Instagram, TikTok).
- `min-height: 100svh`, konten di tengah, `scroll-margin-top: 96px`, dua kolom pada layar lebar dan satu kolom pada `<= 820px`, mendukung tema gelap/terang dan `prefers-reduced-motion`.
- **Cara mengubah isi:** ubah `EMAIL`, daftar `SOCIALS` (URL masih placeholder `#`, samakan dengan ikon sosial di `app/hero.tsx`), dan `COPY` di `components/ContactSection.tsx`.
