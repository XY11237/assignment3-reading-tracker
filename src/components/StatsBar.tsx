import type { Book } from "../types/book";

type StatsBarProps = {
    books: Book[];
};

function StatsBar({ books }: StatsBarProps) {
    const toReadCount = books.filter((book) => book.status === "to-read").length;
    const readingCount = books.filter((book) => book.status === "reading").length;
    const finishedBooks = books.filter((book) => book.status === "finished");

    const ratedFinishedBooks = finishedBooks.filter(
        (book) => book.rating !== undefined,
    );

    const averageRating =
        ratedFinishedBooks.length === 0
            ? 0
            : ratedFinishedBooks.reduce((total, book) => total + book.rating!, 0) /
            ratedFinishedBooks.length;

    return (
        <section className="mt-6 rounded-2xl bg-white p-4 shadow-sm dark:bg-slate-900 dark:shadow-slate-950">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Reading Stats
            </h2>
            <p className="mt-2 text-slate-700 dark:text-slate-300">
                To Read: {toReadCount} <span className="mx-2 text-slate-400">|</span>
                Reading: {readingCount} <span className="mx-2 text-slate-400">|</span>
                Finished: {finishedBooks.length}
            </p>

            <p className="text-slate-700 dark:text-slate-300">
                Average rating:{" "}
                {ratedFinishedBooks.length === 0 ? "No ratings yet" : averageRating.toFixed(1)}
            </p>
        </section>
    );
}

export default StatsBar;