import React from "react";
import { Star, Heart, User, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/book.scss";
import useBookStore from "../features/book/book.service";

interface BookCardProps {
    book: any;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
    const { id, volumeInfo = {}, saleInfo = {} } = book;

    const favorites = useBookStore((state) => state.book.favorites);
    const addFavorite = useBookStore((state) => state.addFavorite);
    const removeFavorite = useBookStore((state) => state.removeFavorite);

    const isFavorited = favorites.some((fav) => fav.id === id);

    const title = volumeInfo.title || "Untitled";
    const authors =
        volumeInfo.authors?.slice(0, 3).join(", ") || "Unknown Author";
    const publishYear = volumeInfo.publishedDate
        ? new Date(volumeInfo.publishedDate).getFullYear()
        : "N/A";
    const genre = volumeInfo.categories?.[0] || "General";
    const rating = volumeInfo.averageRating || 0;
    const description = volumeInfo.description || "No description available.";
    const coverUrl =
        volumeInfo.imageLinks?.thumbnail ||
        "https://via.placeholder.com/300x400?text=No+Cover";

    const price = saleInfo.retailPrice
        ? `${saleInfo.retailPrice.amount} ${saleInfo.retailPrice.currencyCode}`
        : "Free";

    const toggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault();
        if (isFavorited) {
            removeFavorite(id);
        } else {
            addFavorite({
                id,
                title,
                authors: volumeInfo.authors || [],
                imageLinks: volumeInfo.imageLinks,
            });
        }
    };

    return (
        <Link to={`/book/${id}`} className="book-card-container">
            <div className="book-card w-80 bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition-all">
                {/* Book Cover */}
                <div className="book-cover-container relative h-64">
                    <img
                        src={coverUrl}
                        alt={title}
                        className="book-cover w-full h-full object-cover"
                    />

                    {/* Favorite Button */}
                    <button
                        onClick={toggleFavorite}
                        className={`favorite-btn absolute top-4 right-4 p-2 rounded-full ${isFavorited ? "favorited bg-red-500 text-white" : "bg-white"
                            }`}
                    >
                        <Heart
                            className={`w-5 h-5 ${isFavorited ? "fill-current" : "text-gray-600"
                                }`}
                        />
                    </button>
                </div>

                {/* Content */}
                <div className="card-content p-6">
                    <h3 className="title-gradient text-xl font-bold mb-1 line-clamp-2">
                        {title}
                    </h3>

                    <div className="flex items-center justify-between text-gray-600 mb-2">
                        <div className="flex items-center">
                            <User className="w-4 h-4 mr-1" />
                            <span className="text-sm">{authors}</span>
                        </div>
                        <div className="flex items-center text-sm">
                            <Calendar className="w-4 h-4 mr-1" />
                            {publishYear}
                        </div>
                    </div>

                    <span className="genre-badge px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 mb-3 inline-block">
                        {genre}
                    </span>

                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {description}
                    </p>

                    <div className="flex items-center justify-between">
                        <div className="price-tag px-4 py-2 text-lg font-semibold text-gray-800">
                            {price}
                        </div>
                        {saleInfo.buyLink && (
                            <a
                                href={saleInfo.buyLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-primary px-6 py-2 rounded-lg text-white text-sm font-medium ml-2"
                            >
                                Buy Now
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default BookCard;
