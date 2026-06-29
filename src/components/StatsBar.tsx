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
        <section>
            <h2>Reading Stats</h2>

            <p>
                {toReadCount} to read · {readingCount} reading · {finishedBooks.length}{" "}
                finished
            </p>

            <p>
                Average rating:{" "}
                {ratedFinishedBooks.length === 0 ? "No ratings yet" : averageRating.toFixed(1)}
            </p>
        </section>
    );
}

export default StatsBar;