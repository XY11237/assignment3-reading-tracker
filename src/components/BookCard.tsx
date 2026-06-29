import type { Book } from "../types/book";

type BookCardProps = {
    onDelete: (bookId: string) => void;
    book: Book;
    onStatusChange: (bookId: string, direction: "back" | "forward") => void;
    onRate: (bookId: string, rating: number) => void;
};

function BookCard({ book, onDelete, onStatusChange, onRate }: BookCardProps) {
    return (
        <article>
            {book.coverUrl ? (
                <img src={book.coverUrl} alt={`Cover of ${book.title}`} />
            ) : (
                <div>No cover available</div>
            )}

            <h2>{book.title}</h2>
            <p>Author: {book.author}</p>

            {book.firstPublishYear && (
                <p>First published: {book.firstPublishYear}</p>
            )}

            <p>Status: {book.status}</p>
            {book.rating && <p>Rating: {book.rating} / 5</p>}

            {book.status === "finished" && (
                <div>
                    <p>Rate this book:</p>

                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            onClick={() => onRate(book.id, star)}
                        >
                            {star} Star
                        </button>
                    ))}
                </div>
            )}

            <div>
                <button
                    type="button"
                    onClick={() => onStatusChange(book.id, "back")}
                    disabled={book.status === "to-read"}
                >
                    Move Back
                </button>

                <button
                    type="button"
                    onClick={() => onStatusChange(book.id, "forward")}
                    disabled={book.status === "finished"}
                >
                    Move Forward
                </button>
            </div>

            <button type="button" onClick={() => onDelete(book.id)}>
                Delete
            </button>
        </article>
    );
}

export default BookCard;