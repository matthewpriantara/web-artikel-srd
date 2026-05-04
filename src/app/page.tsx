import BlogContainer from "../components/ui/BlogContainer";
import { articlesData } from "../libs/data";

export default function Home() {
  return (
    <div>
      <div className="mb-12 text-center md:text-left select-none">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight leading-none sm:text-5xl">
          Berita Terbaru: Jelajahi Artikel & Pengetahuan
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl">
          Kumpulan artikel terbaru seputar teknologi, budaya, dan sains. Temukan topik menarik dan perluas wawasan Anda.
        </p>
      </div>

      <div className="mb-8">
        <BlogContainer initialArticles={articlesData} />
      </div>
    </div>
  );
}