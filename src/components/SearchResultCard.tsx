import type { Book } from "../types/book";

type SearchResultCardProps = {
    book: Book;
    onAdd: (book: Book) => void;
    isAlreadyAdded: boolean;
};

function SearchResultCard({
    book,
    onAdd,
    isAlreadyAdded,
}: SearchResultCardProps) {
    return (
        <article>
            {book.coverUrl ? (
                <img src={book.coverUrl} alt={`Cover of ${book.title}`} />
            ) : (
                <div>No cover available</div>
            )}

            <h3>{book.title}</h3>
            <p>Author: {book.author}</p>

            {book.firstPublishYear && (
                <p>First published: {book.firstPublishYear}</p>
            )}

            <button
                type="button"
                onClick={() => onAdd(book)}
                disabled={isAlreadyAdded}
            >
                {isAlreadyAdded ? "Already in Library" : "Add to Library"}
            </button>
        </article>
    );
}

export default SearchResultCard;