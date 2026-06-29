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
        <section className="mt-6 rounded-2xl bg-white p-4 shadow-sm">
            <h2 className="text-lg font-semibold text-slate-900">Reading Stats</h2>

            <p className="mt-2 text-slate-700">
                {toReadCount} to read · {readingCount} reading · {finishedBooks.length}{" "}
                finished
            </p>

            <p className="text-slate-700">
                Average rating:{" "}
                {ratedFinishedBooks.length === 0 ? "No ratings yet" : averageRating.toFixed(1)}
            </p>
        </section>
    );
}

export default StatsBar;