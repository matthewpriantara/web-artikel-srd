'use client';
import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import BlogCard from "./BlogCard";
import FilterBar from "./FilterBar";
import { Article } from "../../types/article";
import { useBookmarkStore } from "../../hooks/useBookmarkStore"; 

function BlogContent({ initialArticles }: { initialArticles: Article[] }) {
    const searchParams = useSearchParams();
    const searchQuery = searchParams?.get('q') || '';
    const [activeCategory, setActiveCategory] = useState('Semua');

    const { bookmarkedIds } = useBookmarkStore(); 
    const categories = ['Semua', 'Disimpan', 'Teknologi', 'Sains', 'Budaya', 'Pendidikan', 'Lingkungan'];
    const filteredArticles = initialArticles.filter((article) => {
        const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());

        let matchesCategory = false;
        if (activeCategory === 'Semua') {
            matchesCategory = true;
        } else if (activeCategory === 'Disimpan') {
            matchesCategory = bookmarkedIds.includes(article.id);
        } else {
            matchesCategory = article.category === activeCategory;
        }
        return matchesSearch && matchesCategory;
    });
    return (
        <>
            <div className="flex items-center mb-6">
                <div className="w-1.5 h-6 bg-orange-500 rounded-full mr-3"></div>
                <h1 className="text-2xl font-bold text-gray-900">
                    {activeCategory === 'Disimpan' ? 'Artikel Disimpan' : 'Semua Artikel'}
                </h1>
            </div>
            <FilterBar
                categories={categories}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
            />
            <p className="text-gray-500 text-sm mb-4 font-medium">
                <span className="font-bold text-gray-900">{filteredArticles.length}</span> artikel tersedia
            </p>
            {filteredArticles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredArticles.map((article, index) => (
                        <BlogCard key={article.id} article={article} isPriority={index < 3} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    <p className="text-gray-500 font-medium">
                        {activeCategory === 'Disimpan'
                            ? 'Belum ada artikel yang disimpan.'
                            : 'Maaf, artikel yang Anda cari tidak ditemukan.'}
                    </p>
                </div>
            )}
        </>
    );
}

export default function BlogContainer({ initialArticles }: { initialArticles: Article[] }) {
    return (
        <Suspense fallback={
            <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
                <p className="text-gray-500 font-medium animate-pulse">Loading articles...</p>
            </div>
        }>
            <BlogContent initialArticles={initialArticles} />
        </Suspense>
    );
}