import type { Book } from "../types/book";

type BookCardProps = {
    onDelete: (bookId: string) => void;
    book: Book;
    onStatusChange: (bookId: string, direction: "back" | "forward") => void;
    onRate: (bookId: string, rating: number) => void;
};

function BookCard({ book, onDelete, onStatusChange, onRate }: BookCardProps) {
    return (
        <article className="rounded-2xl bg-white p-3 shadow-sm dark:bg-slate-900 dark:shadow-slate-950">
            {book.coverUrl ? (
                <img
                    src={book.coverUrl}
                    alt={`Cover of ${book.title}`}
                    className="mx-auto h-44 max-w-32 rounded-xl object-contain"
                />
            ) : (
                <div className="mx-auto flex h-44 max-w-32 items-center justify-center rounded-xl bg-slate-200 px-3 text-center text-sm text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                    No cover available
                </div>
            )}

            <h2 className="mt-3 text-xl font-semibold text-slate-900 dark:text-slate-100">
                {book.title}
            </h2>
            <p className="mt-1 text-slate-600 dark:text-slate-300">Author: {book.author}</p>

            {book.firstPublishYear && (
                <p className="mt-1 text-slate-600 dark:text-slate-300">
                    First published: {book.firstPublishYear}
                </p>
            )}

            <p className="mt-1 text-sm font-medium text-indigo-700 dark:text-indigo-300">
                Status: {book.status}
            </p>
            {book.rating && <p className="mt-1 text-slate-600 dark:text-slate-300">
                Rating: {book.rating} / 5
            </p>}

            {book.status === "finished" && (
                <div>
                    <p className="mt-2 text-slate-600 dark:text-slate-300">
                        Rate this book:
                    </p>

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

            <div className="mt-4 flex gap-2">
                <button
                    type="button"
                    onClick={() => onStatusChange(book.id, "back")}
                    disabled={book.status === "to-read"}
                    className="rounded-lg border border-slate-300 px-3 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Move Back
                </button>

                <button
                    type="button"
                    onClick={() => onStatusChange(book.id, "forward")}
                    disabled={book.status === "finished"}
                    className="rounded-lg border border-slate-300 px-3 py-1 text-sm disabled:cursor-not-allowed disabled:opacity-40"
                >
                    Move Forward
                </button>
            </div>

            <button
                type="button"
                onClick={() => onDelete(book.id)}
                className="mt-3 rounded-lg bg-red-500 px-3 py-1 text-sm font-medium text-white hover:bg-red-600"
            >
                Delete
            </button>
        </article>
    );
}

export default BookCard;