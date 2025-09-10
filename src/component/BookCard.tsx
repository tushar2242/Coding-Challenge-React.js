import React, { useState } from "react";
import { Star, Heart, User, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/book.scss";

interface BookCardProps {
    book: any;
}

const BookCard: React.FC<BookCardProps> = ({ book }) => {
    const [isFavorited, setIsFavorited] = useState(false);

    const {
        id,
        volumeInfo = {},
        saleInfo = {},
    } = book;

    const title = volumeInfo.title || "Untitled";
    const authors = volumeInfo.authors?.join(", ") || "Unknown Author";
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

    // const renderStars = (rating: number) => {
    //     const stars = [];
    //     const fullStars = Math.floor(rating);
    //     const hasHalfStar = rating % 1 !== 0;

    //     for (let i = 0; i < fullStars; i++) {
    //         stars.push(
    //             <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
    //         );
    //     }

    //     if (hasHalfStar) {
    //         stars.push(
    //             <Star
    //                 key="half"
    //                 className="w-4 h-4 fill-yellow-200 text-yellow-400"
    //             />
    //         );
    //     }

    //     const emptyStars = 5 - Math.ceil(rating);
    //     for (let i = 0; i < emptyStars; i++) {
    //         stars.push(
    //             <Star key={`empty-${i}`} className="w-4 h-4 text-gray-300" />
    //         );
    //     }

    //     return stars;
    // };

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
                        onClick={(e) => {
                            e.preventDefault();
                            setIsFavorited(!isFavorited);
                        }}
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
                    {/* Title */}
                    <h3 className="title-gradient text-xl font-bold mb-1 line-clamp-2">
                        {title}
                    </h3>

                    {/* Author & Year */}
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

                    {/* Genre */}
                    <span className="genre-badge px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700 mb-3 inline-block">
                        {genre}
                    </span>

                    {/* Rating */}
                    {/* <div className="flex items-center mb-3">
                        <div className="flex mr-2">{renderStars(rating)}</div>
                        <span className="text-sm text-gray-600">
                            {rating > 0 ? rating : "No Rating"}
                        </span>
                    </div> */}

                    {/* Description */}
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                        {description}
                    </p>

                    {/* Price & Action */}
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
