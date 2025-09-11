import { useEffect, useMemo, useState } from "react";
import { Search, Filter, TrendingUp, BookOpen } from "lucide-react";
import useBookStore from "../../features/book/book.service";
import BookCard from "../../component/BookCard";

export const sampleBooks = [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        genre: "Classic Literature",
        publishYear: "1925",
        rating: 4.2,
        price: "$12.99",
        coverUrl:
            "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=300&h=400&fit=crop",
        description:
            "A timeless tale of love, wealth, and the American Dream set in the Jazz Age.",
        isNew: false,
    },
    {
        id: 2,
        title: "Dune",
        author: "Frank Herbert",
        genre: "Science Fiction",
        publishYear: "1965",
        rating: 4.6,
        price: "$15.99",
        coverUrl:
            "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=300&h=400&fit=crop",
        description:
            "Epic space opera about politics, religion, and power on the desert planet Arrakis.",
        isNew: true,
    },
    {
        id: 3,
        title: "Pride and Prejudice",
        author: "Jane Austen",
        genre: "Romance",
        publishYear: "1813",
        rating: 4.4,
        price: "$10.99",
        coverUrl:
            "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=300&h=400&fit=crop",
        description:
            "A witty romance about love, marriage, and social expectations in Georgian England.",
        isNew: false,
    },
    {
        id: 4,
        title: "The Midnight Library",
        author: "Matt Haig",
        genre: "Contemporary Fiction",
        publishYear: "2020",
        rating: 4.1,
        price: "$14.99",
        coverUrl:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop",
        description:
            "A magical story about life, regret, and the infinite possibilities that exist between life and death.",
        isNew: true,
    },
    {
        id: 5,
        title: "Atomic Habits",
        author: "James Clear",
        genre: "Self-Help",
        publishYear: "2018",
        rating: 4.7,
        price: "$13.99",
        coverUrl:
            "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=300&h=400&fit=crop",
        description:
            "Transform your life with tiny changes in behavior that deliver remarkable results.",
        isNew: false,
    },
    {
        id: 6,
        title: "The Seven Husbands of Evelyn Hugo",
        author: "Taylor Jenkins Reid",
        genre: "Historical Fiction",
        publishYear: "2017",
        rating: 4.5,
        price: "$11.99",
        coverUrl:
            "https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=300&h=400&fit=crop",
        description:
            "A reclusive Hollywood icon tells her life story to an unknown journalist.",
        isNew: false,
    },
];

const HomePage = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const {
        book: { list, search, total, page },
        get,
    } = useBookStore();

    // function dBounce(fn: (...args: any[]) => void, delay = 300) {
    //     let timer: any;
    //     return (...args: any[]) => {
    //         clearTimeout(timer);
    //         timer = setTimeout(() => {
    //             fn(...args);
    //         }, delay);
    //     };
    // }
    useEffect(() => {
        get.list();
    }, [page]);


    // const dbounceSearch = useMemo(
    //     () =>
    //         dBounce((value: any) => {
    //             get.paginate({ search: value });
    //         }, 300),
    //     []
    // );

    function handleSearch(value: any) {
        get.paginate({ search: value });
        setSearchQuery(value);
    }

    return (
        <div className="homepage font-sans">
            {/* Hero Section */}
            <div className="hero-section flex items-center justify-center relative bg-gradient-to-r from-purple-800 via-indigo-700 to-blue-600 text-white overflow-hidden">
                {/* Floating Shapes */}
                <div className="absolute inset-0 -z-10">
                    <div className="absolute top-10 left-20 w-40 h-40 bg-pink-400 rounded-full blur-3xl opacity-30"></div>
                    <div className="absolute bottom-10 right-20 w-56 h-56 bg-yellow-300 rounded-full blur-3xl opacity-30"></div>
                </div>

                <div className="hero-content container mx-auto px-4 text-center">
                    <h1 className="text-6xl md:text-7xl font-extrabold mb-6 leading-tight drop-shadow-lg">
                        Discover Your Next
                        <span className="block bg-gradient-to-r from-yellow-300 to-pink-400 bg-clip-text text-transparent">
                            Great Read
                        </span>
                    </h1>
                    <p className="text-lg md:text-xl opacity-90 mb-10 max-w-2xl mx-auto leading-relaxed">
                        Explore millions of books, connect with fellow readers, and embark
                        on literary adventures that will change your perspective forever.
                    </p>

                    {/* Search Box */}
                    <div className="bg-white rounded-2xl p-4 max-w-3xl mx-auto mb-12 shadow-xl">
                        <div className="flex items-center gap-3">
                            <Search className="w-6 h-6 text-gray-500" />
                            <input
                                type="text"
                                placeholder="Search for books, authors, genres..."
                                className="flex-1 py-3 px-2 text-gray-800 focus:outline-none"
                                value={searchQuery}
                                onChange={(e) => handleSearch(e.target.value)}
                            />
                            <button className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold hover:scale-105 transition-all">
                                Search
                            </button>
                        </div>
                    </div>

                    {/* Stats */}
                    {/* <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md text-center shadow-lg hover:scale-105 transition">
                            <div className="text-3xl font-bold mb-2">10M+</div>
                            <div className="text-sm opacity-80">Books Available</div>
                        </div>
                        <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md text-center shadow-lg hover:scale-105 transition">
                            <div className="text-3xl font-bold mb-2">2M+</div>
                            <div className="text-sm opacity-80">Happy Readers</div>
                        </div>
                        <div className="p-6 rounded-2xl bg-white/10 backdrop-blur-md text-center shadow-lg hover:scale-105 transition">
                            <div className="text-3xl font-bold mb-2">50K+</div>
                            <div className="text-sm opacity-80">New Releases</div>
                        </div>
                    </div> */}
                </div>
            </div>

            {/* Trending Section */}
            <div className="content-section py-2 px-6 bg-gray-50">
                <div className="container mx-auto">
                    {/* Section Header */}
                    {/* <div className="text-center mb-14">
                        <div className="flex justify-center items-center gap-3 mb-4">
                            <TrendingUp className="w-8 h-8 text-purple-600" />
                            <h2 className="text-4xl font-bold text-gray-800">Trending Now</h2>
                        </div>
                        {/* <p className="text-gray-600 text-lg max-w-xl mx-auto">
                            Discover the most popular books that everyone is talking about
                            this month.
                        </p> 
                    </div> */}

                    {/* Book Grid */}
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                        {list.map((book, index) => (
                            <BookCard key={index} book={book} />
                        ))}
                    </div>

                    {/* Load More Button */}
                    <div className="text-center mt-16">
                        <button className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-12 py-4 rounded-2xl font-semibold text-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300">
                            Load More Books
                        </button>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-gradient-to-r from-purple-700 to-blue-700 text-white py-20 text-center">
                <BookOpen className="w-14 h-14 mx-auto mb-6" />
                <h3 className="text-4xl font-bold mb-4">Join Our Community</h3>
                <p className="text-lg max-w-2xl mx-auto mb-8 opacity-90">
                    Sign up today to save your favorite books, write reviews, and connect
                    with passionate readers worldwide.
                </p>
                <button className="px-10 py-4 bg-yellow-400 text-black font-semibold rounded-xl hover:bg-yellow-300 transition-all">
                    Get Started
                </button>
            </div>
        </div>
    );
};

export default HomePage;
