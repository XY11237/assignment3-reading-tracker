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
        <article className="rounded-2xl bg-white p-4 shadow-sm">
            {book.coverUrl ? (
                <img src={book.coverUrl} alt={`Cover of ${book.title}`}
                    className="h-64 w-full rounded-xl object-cover"
                />
            ) : (
                <div className="flex h-64 items-center justify-center rounded-xl bg-slate-200 text-slate-500">
                    No cover available
                </div>
            )}

            <h3 className="mt-4 text-lg font-semibold text-slate-900">{book.title}</h3>
            <p>Author: {book.author}</p>

            {book.firstPublishYear && (
                <p>First published: {book.firstPublishYear}</p>
            )}

            <button
                type="button"
                onClick={() => onAdd(book)}
                disabled={isAlreadyAdded}
                className="mt-4 rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
                {isAlreadyAdded ? "Already in Library" : "Add to Library"}
            </button>
        </article>
    );
}

export default SearchResultCard;