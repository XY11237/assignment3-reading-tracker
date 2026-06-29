import type { Book } from "../types/book";

type BookCardProps = {
    onDelete: (bookId: string) => void;
    book: Book;
    onStatusChange: (bookId: string, direction: "back" | "forward") => void;
};

function BookCard({ book, onDelete, onStatusChange }: BookCardProps) {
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