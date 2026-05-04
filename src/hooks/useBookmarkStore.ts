import { create } from 'zustand';

interface BookmarkState {
  bookmarkedIds: string[];
  toggleBookmark: (id: string) => void;
}

export const useBookmarkStore = create<BookmarkState>((set) => ({
  bookmarkedIds: [],
  toggleBookmark: (id) =>
    set((state) => ({
      bookmarkedIds: state.bookmarkedIds.includes(id)
        ? state.bookmarkedIds.filter((bId) => bId !== id)
        : [...state.bookmarkedIds, id],
    })),
}));
