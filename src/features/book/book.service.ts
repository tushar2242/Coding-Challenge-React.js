// src/features/books/useBookStore.ts
import { create } from "zustand";
import { combine } from "zustand/middleware";
import Api from "../../api/Api";

export interface Book {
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
            },
        },
        (set, get) => ({
            get: {
                list: async () => {
                    const {
                        book: { page, size, search },
                    } = get();



                    const res = await Api.get<any>(path, {
                        q: search || 'trending',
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
                        }, 300);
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
                console.log(res)
                set((prev) => ({
                    book: {
                        ...prev.book,
                        details: res?.volumeInfo,
                    },
                }));
                return res;
            },
        })
    )
);

export default useBookStore;
