# Panduan Presentasi Video (Semua File Projek)
**Projek:** ArtikelInspirasi (Next.js & React)

Panduan ini memuat penjelasan inti dari **semua file** yang ada di dalam projekmu beserta petunjuk bagian kode mana yang harus ditunjukkan di layar saat presentasi.

---

## 📂 Daftar Semua File dan Penjelasan Inti

Berikut adalah urutan presentasi file demi file agar penguji melihat seluruh struktur projekmu:

### 1. File Konfigurasi & Global

#### `src/app/globals.css`
* **Penjelasan Inti:** Menyediakan styling global dasar untuk seluruh website menggunakan Tailwind CSS versi terbaru.
* **Bagian yang Ditunjukkan:** Baris `@import "tailwindcss";` di paling atas file.

#### `src/types/article.d.ts` (atau `article.ts`)
* **Penjelasan Inti:** Berisi definisi tipe data TypeScript (`interface Article`) untuk memastikan semua data artikel memiliki struktur yang konsisten (ID, slug, title, content, coverImage, dll).
* **Bagian yang Ditunjukkan:** Baris `export interface Article { ... }`.

#### `src/libs/data.ts`
* **Penjelasan Inti:** File penyimpan data statis artikel. Berfungsi mensimulasikan *database* artikel yang nantinya diambil dan dirender di halaman web.
* **Bagian yang Ditunjukkan:** Array objek `articlesData` dengan format slug, title, dan isi kontennya.

---

### 2. File Routing & Server-Side Rendering (SSR)

#### `src/app/layout.tsx`
* **Penjelasan Inti:** Kerangka utama aplikasi. Mengatur font global (Geist), menyisipkan `<Navbar />` di atas, dan `<Footer />` di bawah agar tampil di setiap halaman secara konsisten.
* **Bagian yang Ditunjukkan:** Kode di dalam `RootLayout({ children })` yang membungkus `children` dengan `Navbar` dan `Footer`.

#### `src/app/page.tsx`
* **Penjelasan Inti:** Halaman Beranda (Home) utama. Karena tidak menggunakan `'use client'`, file ini berjalan sebagai **Server Component (SSR)** yang ditarik cepat oleh browser di awal.
* **Bagian yang Ditunjukkan:** Baris `<BlogContainer initialArticles={articlesData} />` yang mengoper data artikel ke komponen Client.

#### `src/app/blog/[slug]/page.tsx`
* **Penjelasan Inti:** Halaman detail artikel. Memanfaatkan **Dynamic Routing** (`[slug]`) dan memproses parameter secara asinkron (`async/await params`).
* **Bagian yang Ditunjukkan:**
  1. Fungsi `export default async function ArticleDetail({ params })`.
  2. Baris `const { slug } = await params;` untuk mengambil data slug dari URL.
  3. Fungsi `renderMarkdown` yang mengubah teks format Markdown (`##`, `###`, `-`, `**`) menjadi elemen HTML visual.

---

### 3. File Custom Hooks & State Management

#### `src/hooks/useDebounce.ts`
* **Penjelasan Inti:** Custom hook untuk **Debouncing** input pencarian. Berfungsi menunda eksekusi navigasi pencarian selama `500ms` agar website tidak lag ketika user mengetik cepat.
* **Bagian yang Ditunjukkan:** Baris `setTimeout` dan `clearTimeout` di dalam `useEffect`.

#### `src/hooks/useBookmarkStore.ts`
* **Penjelasan Inti:** Global State Management menggunakan **Zustand**. Berfungsi menyimpan ID artikel yang di-bookmark oleh pengguna ke memori global.
* **Bagian yang Ditunjukkan:** Baris `create<BookmarkState>((set) => ({ ... }))` dan fungsi `toggleBookmark` yang menambah/menghapus ID dari array.

---

### 4. File Komponen Antarmuka (Client-Side / CSR)

#### `src/components/ui/Footer.tsx`
* **Penjelasan Inti:** Komponen statis di bagian bawah halaman yang menampilkan informasi hak cipta dan nama brand.
* **Bagian yang Ditunjukkan:** Elemen `<footer>` di bagian return.

#### `src/components/ui/SearchBar.tsx`
* **Penjelasan Inti:** Komponen input pencarian yang reusable (dapat digunakan kembali). 
* **Bagian yang Ditunjukkan:** Properti `onChange={(e) => onChange(e.target.value)}` pada elemen `<input>`.

#### `src/components/ui/FilterBar.tsx`
* **Penjelasan Inti:** Komponen daftar kategori artikel. Menampilkan tombol-tombol kategori secara dinamis.
* **Bagian yang Ditunjukkan:** Fungsi `categories.map((category) => ...)` yang merender tombol filter.

#### `src/components/ui/Navbar.tsx`
* **Penjelasan Inti:** Header website yang berisi logo brand dan search bar. Menggunakan hook `useDebounce` untuk mengupdate parameter pencarian di URL secara efisien.
* **Bagian yang Ditunjukkan:**
  1. Hook `const debounceSearch = useDebounce(searchQuery, 500);`.
  2. `useEffect` yang memicu `router.push` hanya saat nilai `debounceSearch` berubah.

#### `src/components/ui/BlogCard.tsx`
* **Penjelasan Inti:** Komponen kartu artikel yang menampilkan ringkasan artikel di halaman utama.
* **Bagian yang Ditunjukkan:**
  1. Penggunaan komponen `<Image>` dari Next.js untuk optimasi gambar.
  2. Tombol bintang ★ yang memicu `toggleBookmark(article.id)` dari Zustand.

#### `src/components/ui/BlogContainer.tsx`
* **Penjelasan Inti:** Container utama yang membungkus `FilterBar` dan daftar `BlogCard`. Mengatur logika pemfilteran lokal (`useState` untuk kategori aktif).
* **Bagian yang Ditunjukkan:**
  1. Kategori baru `'Disimpan'` pada array `categories`.
  2. Logika `if (activeCategory === 'Disimpan') { matchesCategory = bookmarkedIds.includes(article.id); }`.
