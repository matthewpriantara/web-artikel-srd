'use client';

import Link from 'next/link';
import { useSearchParams, useRouter, usePathname } from 'next/navigation';
import { useState, useEffect, Suspense } from 'react';
import SearchBar from './SearchBar';
import { useDebounce } from '../../hooks/useDebounce';

function NavbarContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();

    const [searchQuery, setSearchQuery] = useState('');
    const debounceSearch = useDebounce(searchQuery, 500); 

    useEffect(() => {
        const q = searchParams?.get('q') || '';
        if (q !== searchQuery) setSearchQuery(q);
    }, [searchParams]);

    useEffect(() => {
        const q = searchParams?.get('q') || '';
        if (debounceSearch === q) return; 

        const params = new URLSearchParams(searchParams?.toString() || '');
        if (debounceSearch) {
            params.set('q', debounceSearch);
        } else {
            params.delete('q');
        }

        const url = pathname !== '/' && pathname !== '/artikel' ? '/' : pathname;
        router.push(`${url}?${params.toString()}`);
    }, [debounceSearch, router, pathname, searchParams]);

    const handleSearch = (val: string) => {
        setSearchQuery(val);
    };

    return (
        <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100/80 shadow-sm transition-all duration-300 select-none">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-20 gap-4">

                    <div className="flex items-center flex-shrink-0">
                        <Link href="/" className="flex items-center group cursor-pointer">
                            <div className="flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-xl bg-gradient-to-tr from-orange-500 to-amber-400 text-white shadow-md shadow-orange-500/20 group-hover:scale-105 transition-all duration-300">
                                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                                </svg>
                            </div>
                            <span className="ml-3 text-lg md:text-xl font-black bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent group-hover:text-orange-600 transition-colors duration-300">
                                ArtikelInspirasi
                            </span>
                        </Link>
                    </div>
                    <div className="flex-1 max-w-sm md:max-w-md">
                        <SearchBar
                            value={searchQuery}
                            onChange={handleSearch}
                            className="relative"
                        />
                    </div>

                </div>
            </div>
        </nav>
    );
}

export default function Navbar() {
    return (
        <Suspense fallback={<div className="h-16 bg-white border-b border-gray-100"></div>}>
            <NavbarContent />
        </Suspense>
    );
}
