import BlogCard from "../components/ui/BlogCard";
import { articlesData } from "../libs/data";

export default function Home() {
  return (
    <div>
      {/* Hero Section Singkat */}
      <div className="mb-12 text-center md:text-left">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
          Berita Terbaru: Jelajahi Artikel & Pengetahuan
        </h1>
        <p className="text-lg text-gray-600">
          Kumpulan artikel terbaru seputar teknologi, budaya, dan sains.
        </p>
      </div>

      {/* Grid Artikel */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">Daftar Artikel</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articlesData.map((article, index) => (
            <BlogCard key={article.id} article={article} isPriority={index < 3} />
          ))}
        </div>
      </div>
    </div>
  );
}