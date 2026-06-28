import BookCard from "./components/BookCard";
import type { Book } from "./types/book";

const sampleBook: Book = {
  id: "harry-potter-1",
  title: "Harry Potter and the Sorcerer's Stone",
  author: "J. K. Rowling",
  firstPublishYear: 1997,
  coverUrl: "https://covers.openlibrary.org/b/id/7984916-M.jpg",
  status: "to-read",
  dateAdded: new Date().toISOString(),
};

function App() {
  return (
    <main>
      <h1>Reading Tracker</h1>
      <p>Search for books and track your reading progress.</p>
      <BookCard book={sampleBook} />
    </main>
  );
}

export default App;