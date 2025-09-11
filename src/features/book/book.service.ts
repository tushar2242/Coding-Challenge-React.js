import { create } from "zustand";
import { combine } from "zustand/middleware";
import Api from "../../api/Api";

export interface Book {
    imageLinks: any;
    id: string;
    title: string;
    authors: string[];
    description?: string;
    publishedDate?: string;
    categories?: string[];
    averageRating?: number;
    pageCount?: number;
    thumbnail?: string;
}

const path = "/volumes";
let timeOut: any = null;

const loadFavorites = (): Book[] => {
    try {
        const stored = localStorage.getItem("favorites");
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
};

const saveFavorites = (favorites: Book[]) => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
};

const useBookStore = create(
    combine(
        {
            book: {
                id: null as string | null,
                total: 0,
                page: 1,
                size: 10,
                search: "" as string | null,
                list: [] as Book[],
                details: {} as Partial<Book> | null,
                favorites: loadFavorites() as Book[],
            },
        },
        (set, get) => ({
            get: {
                list: async () => {
                    const {
                        book: { page, size, search },
                    } = get();

                    const res = await Api.get<any>(path, {
                        q: search || "trending",
                        startIndex: (page - 1) * size,
                        maxResults: size,
                    });

                    set((prev) => ({
                        book: {
                            ...prev.book,
                            list: res.items,
                            total: res.totalItems || 0,
                        },
                    }));
                },

                paginate: ({
                    page,
                    size,
                    search,
                }: {
                    page?: number;
                    size?: number;
                    search?: string;
                }) => {
                    clearTimeout(timeOut);

                    const init = () => {
                        set((prev) => ({
                            book: {
                                ...prev.book,
                                page: page || prev.book.page,
                                size: size || prev.book.size,
                                search: search || prev.book.search,
                            },
                        }));
                        useBookStore.getState().get.list();
                    };

                    if (search) {
                        timeOut = setTimeout(() => {
                            init();
                        }, 500);
                        set((prev) => ({ book: { ...prev.book, search } }));
                        return;
                    }

                    init();
                },
            },

            select: (id: string) => {
                set((prev) => ({ book: { ...prev.book, id } }));
            },

            getDetailsById: async (id: string) => {
                const res = await Api.get<any>(`${path}/${id}`);
                set((prev) => ({
                    book: {
                        ...prev.book,
                        details: { ...res?.volumeInfo, id },
                    },
                }));
                return res;
            },

            addFavorite: (book: Book) => {
                set((prev) => {
                    const exists = prev.book.favorites.some((b) => b.id === book.id);
                    if (exists) return prev;
                    const updated = [...prev.book.favorites, book];
                    saveFavorites(updated);
                    return { book: { ...prev.book, favorites: updated } };
                });
            },

            removeFavorite: (id: string) => {
                set((prev) => {
                    const updated = prev.book.favorites.filter((b) => b.id !== id);
                    saveFavorites(updated);
                    return { book: { ...prev.book, favorites: updated } };
                });
            },

            toggleFavorite: (book: Book) => {
                const { addFavorite, removeFavorite } = useBookStore.getState();
                const exists = get().book.favorites.some((b) => b.id === book.id);
                if (exists) removeFavorite(book.id);
                else addFavorite(book);
            },

            getFavorites: () => {
                return get().book.favorites;
            },
        })
    )
);

export default useBookStore;
