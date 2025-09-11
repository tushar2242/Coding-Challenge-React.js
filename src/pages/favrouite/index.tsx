import React from "react";
import { Link } from "react-router-dom";
import "../../styles/fav.scss";
import useBookStore from "../../features/book/book.service";

const FavoritesPage: React.FC = () => {
    const favorites = useBookStore((state) => state.book.favorites);
    const removeFavorite = useBookStore((state) => state.removeFavorite);

    if (!favorites || favorites.length === 0) {
        return (
            <div className="favorites-page empty">
                <p>No favorites yet ❤️</p>
            </div>
        );
    }

    return (
        <div className="favorites-page">
            <h1>My Favorites</h1>
            <div className="favorites-grid">
                {favorites.map((book) => (
                    <div key={book.id} className="favorite-card">
                        <Link to={`/book/${book.id}`} className="favorite-link">
                            <img
                                src={
                                    (book as any).thumbnail ||
                                    book.imageLinks?.thumbnail ||
                                    "/placeholder.png"
                                }
                                alt={book.title}
                            />
                            <div className="info">
                                <h3>{book.title}</h3>
                                <p>{book.authors?.join(", ") || "Unknown Author"}</p>
                            </div>
                        </Link>
                        <button
                            className="remove-btn"
                            onClick={() => removeFavorite(book.id)}
                        >
                            Remove ❌
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FavoritesPage;
