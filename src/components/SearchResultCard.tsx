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
        <article className="rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 dark:shadow-slate-950">
            {book.coverUrl ? (
                <img src={book.coverUrl} alt={`Cover of ${book.title}`}
                    className="mx-auto h-44 max-w-32 rounded-xl object-contain"
                />
            ) : (
                <div className="mx-auto flex h-44 max-w-32 items-center justify-center rounded-xl bg-slate-200 px-3 text-center text-sm text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                    No cover available
                </div>
            )}

            <h3 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
                {book.title}
            </h3>
            <p className="mt-1 text-slate-600 dark:text-slate-300">Author: {book.author}</p>

            {book.firstPublishYear && (
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                    First published: {book.firstPublishYear}
                </p>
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