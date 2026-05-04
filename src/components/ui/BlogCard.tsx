"use client";

import Image from "next/image";
import Link from "next/link";
import { Article } from "../../types/article";
import { useBookmarkStore } from "../../hooks/useBookmarkStore";


const getCategoryColor = (category: string) => {
  switch (category.toLowerCase()) {
    case 'teknologi': return 'bg-blue-100 text-blue-600';
    case 'budaya': return 'bg-orange-100 text-orange-600';
    case 'lingkungan': return 'bg-green-100 text-green-600';
    case 'pendidikan': return 'bg-teal-100 text-teal-600';
    case 'sains': return 'bg-purple-100 text-purple-600';
    default: return 'bg-gray-100 text-gray-600';
  }
};

export default function BlogCard({ article, isPriority }: { article: Article; isPriority?: boolean }) {
  const { bookmarkedIds, toggleBookmark } = useBookmarkStore();
  const isBookmarked = bookmarkedIds.includes(article.id);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-lg transition-all duration-300 flex flex-col h-full">
      <div className="relative h-48 w-full">
        <button
          onClick={(e) => { e.preventDefault(); toggleBookmark(article.id); }}
          className={`absolute top-2 right-2 z-10 p-2 rounded-full shadow-md ${isBookmarked ? 'bg-orange-500 text-white' : 'bg-white text-gray-400'}`}
        >
          ★
        </button>
        <Image
          src={article.coverImage}
          alt={article.title}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          loading={isPriority ? "eager" : undefined}
        />
      </div>

      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-3 mb-4">
          <span className={`text-xs font-bold px-3 py-1 rounded-full ${getCategoryColor(article.category)}`}>
            {article.category}
          </span>
          <span className="text-gray-400 text-xs font-medium">
            {article.readTime} mnt
          </span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 leading-snug">
          {article.title}
        </h3>
        <p className="text-gray-500 text-sm mb-6 line-clamp-3 flex-grow leading-relaxed">
          {article.excerpt}
        </p>

        <div className="mt-auto flex items-center justify-between border-t border-gray-50 pt-4">
          <span className="text-gray-400 text-sm font-medium">
            {article.author}
          </span>
          <Link
            href={`/blog/${article.slug}`}
            className="text-orange-500 hover:text-orange-600 text-sm font-bold flex items-center gap-1 transition-colors"
          >
            Baca <span className="text-lg leading-none">&rarr;</span>
          </Link>
        </div>
      </div>
    </div>
  );
}