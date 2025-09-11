import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import '../styles/book-detail.scss'
import useBookStore from "../features/book/book.service";

const BookDetailPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const store = useBookStore() as any;

    useEffect(() => {
        if (id) store.getDetailsById(id);
    }, [id]);

    const book = store.book.details;
    // console.log(book)

    if (!book) return <div className="book-detail">Book not found</div>;

    return (
        <div className="book-detail">
            <div className="book-cover">
                <img src={book.imageLinks?.thumbnail || ""} alt={book.title || "No Title"} />
            </div>

            <div className="book-info">
                <h1>{book.title || "No Title"}</h1>
                <p className="author">{book.authors?.join(", ") || "Unknown Author"}</p>

                <div className="meta">
                    <span>{book.publisher || ""}</span>
                    <span>{book.publishedDate || ""}</span>
                    <span>{book.categories?.join(", ") || ""}</span>
                    <span>{book.pageCount ? `${book.pageCount} pages` : ""}</span>
                </div>

                <p className="isbn">
                    {book.isbn10 && <>ISBN-10: {book.isbn10}</>}
                    {book.isbn13 && <> | ISBN-13: {book.isbn13}</>}
                </p>

                <p className="price">{book.price || "Not for Sale"}</p>

                <p className="description">{book.description || "No description"}</p>

                <div className="actions">
                    {book.previewLink && (
                        <a href={book.previewLink} target="_blank" rel="noreferrer">
                            Preview
                        </a>
                    )}
                    {book.infoLink && (
                        <a href={book.infoLink} target="_blank" rel="noreferrer">
                            More Info
                        </a>
                    )}
                    {book.pdfLink && (
                        <a href={book.pdfLink} target="_blank" rel="noreferrer">
                            Download PDF
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BookDetailPage;
