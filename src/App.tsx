import BookCard from "./components/BookCard";
import type { Book } from "./types/book";
import { useState } from "react";

const sampleBooks: Book[] = [
  {
    id: "harry-potter-1",
    title: "Harry Potter and the Sorcerer's Stone",
    author: "J. K. Rowling",
    firstPublishYear: 1997,
    coverUrl: "https://covers.openlibrary.org/b/id/7984916-M.jpg",
    status: "to-read",
    dateAdded: new Date().toISOString(),
  },
  {
    id: "the-hobbit",
    title: "The Hobbit",
    author: "J. R. R. Tolkien",
    firstPublishYear: 1937,
    coverUrl: "https://covers.openlibrary.org/b/id/6979861-M.jpg",
    status: "reading",
    dateAdded: new Date().toISOString(),
  },
  {
    id: "pride-and-prejudice",
    title: "Pride and Prejudice",
    author: "Jane Austen",
    firstPublishYear: 1813,
    status: "finished",
    rating: 5,
    dateAdded: new Date().toISOString(),
  },
];

function App() {
  const [library, setLibrary] = useState<Book[]>(sampleBooks);
  function handleDeleteBook(bookId: string) {
    setLibrary(library.filter((book) => book.id !== bookId));
  }
  return (
    <main>
      <h1>Reading Tracker</h1>
      <p>Search for books and track your reading progress.</p>
      <section>
        {library.map((book) => (
          <BookCard key={book.id} book={book} onDelete={handleDeleteBook} />
        ))}
      </section>
    </main>
  );
}

export default App;