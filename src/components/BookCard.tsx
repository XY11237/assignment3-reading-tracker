import type { Book } from "../types/book";

type BookCardProps = {
    onDelete: (bookId: string) => void;
    book: Book;
};

function BookCard({ book, onDelete }: BookCardProps) {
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

            <button type="button" onClick={() => onDelete(book.id)}>
                Delete
            </button>
        </article>
    );
}

export default BookCard;