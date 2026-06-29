import BookCard from "./components/BookCard";
import type {
  Book,
  OpenLibrarySearchResponse,
  SortBy,
  SortDirection,
  StatusFilter,
  Theme
} from "./types/book";
import { useEffect, useState } from "react";
import StatsBar from "./components/StatsBar";
import SearchBar from "./components/SearchBar";
import SearchResultCard from "./components/SearchResultCard";

const LIBRARY_STORAGE_KEY = "reading-tracker-library";
const THEME_STORAGE_KEY = "reading-tracker-theme";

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

function getStoredLibrary() {
  try {
    const storedLibrary = localStorage.getItem(LIBRARY_STORAGE_KEY);

    if (!storedLibrary) {
      return sampleBooks;
    }

    const parsedLibrary: Book[] = JSON.parse(storedLibrary);
    return parsedLibrary;
  } catch {
    return sampleBooks;
  }
}

function getStoredTheme(): Theme {
  try {
    const storedTheme = localStorage.getItem(THEME_STORAGE_KEY);

    if (storedTheme === "dark" || storedTheme === "light") {
      return storedTheme;
    }

    return "light";
  } catch {
    return "light";
  }
}

function App() {
  const [library, setLibrary] = useState<Book[]>(getStoredLibrary);
  const [theme, setTheme] = useState<Theme>(getStoredTheme);

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const [sortBy, setSortBy] = useState<SortBy>("dateAdded");
  const [sortDirection, setSortDirection] = useState<SortDirection>("desc");

  const [searchQuery, setSearchQuery] = useState("");

  const [searchResults, setSearchResults] = useState<Book[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState("");

  const filteredBooks =
    statusFilter === "all"
      ? library
      : library.filter((book) => book.status === statusFilter);

  const sortedBooks = [...filteredBooks].sort((firstBook, secondBook) => {
    let comparison = 0;

    if (sortBy === "title") {
      comparison = firstBook.title.localeCompare(secondBook.title);
    }

    if (sortBy === "author") {
      comparison = firstBook.author.localeCompare(secondBook.author);
    }

    if (sortBy === "dateAdded") {
      comparison =
        new Date(firstBook.dateAdded).getTime() -
        new Date(secondBook.dateAdded).getTime();
    }

    return sortDirection === "asc" ? comparison : -comparison;
  });

  useEffect(() => {
    try {
      localStorage.setItem(LIBRARY_STORAGE_KEY, JSON.stringify(library));
    } catch {
      // If saving fails, keep the app running.
    }
  }, [library]);

  useEffect(() => {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // If saving fails, keep the app running.
    }
  }, [theme]);

  useEffect(() => {
    if (searchQuery === "") {
      setSearchResults([]);
      setSearchError("");
      return;
    }

    async function searchBooks() {
      setIsSearching(true);
      setSearchError("");

      try {
        const response = await fetch(
          `https://openlibrary.org/search.json?q=${encodeURIComponent(
            searchQuery,
          )}&limit=10`,
        );

        if (!response.ok) {
          throw new Error("Book search failed.");
        }

        const data: OpenLibrarySearchResponse = await response.json();

        const books: Book[] = data.docs.map((apiBook) => ({
          id: apiBook.key,
          title: apiBook.title,
          author: apiBook.author_name?.[0] ?? "Unknown author",
          firstPublishYear: apiBook.first_publish_year,
          coverUrl: apiBook.cover_i
            ? `https://covers.openlibrary.org/b/id/${apiBook.cover_i}-M.jpg`
            : undefined,
          status: "to-read",
          dateAdded: new Date().toISOString(),
        }));

        setSearchResults(books);
      } catch {
        setSearchError("Could not search books. Please try again.");
        setSearchResults([]);
      } finally {
        setIsSearching(false);
      }
    }

    searchBooks();
  }, [searchQuery]);

  function handleDeleteBook(bookId: string) {
    setLibrary(library.filter((book) => book.id !== bookId));
  }

  function handleSearch(query: string) {
    setSearchQuery(query);
  }

  function handleAddBook(bookToAdd: Book) {
    const isDuplicate = library.some((book) => book.id === bookToAdd.id);

    if (isDuplicate) {
      return;
    }

    setLibrary([
      ...library,
      {
        ...bookToAdd,
        status: "to-read",
        rating: undefined,
        dateAdded: new Date().toISOString(),
      },
    ]);
  }

  function handleStatusChange(bookId: string, direction: "back" | "forward") {
    const statuses: Book["status"][] = ["to-read", "reading", "finished"];

    setLibrary(
      library.map((book) => {
        if (book.id !== bookId) {
          return book;
        }

        const currentIndex = statuses.indexOf(book.status);

        const nextIndex =
          direction === "forward" ? currentIndex + 1 : currentIndex - 1;

        const nextStatus = statuses[nextIndex];

        if (!nextStatus) {
          return book;
        }

        return {
          ...book,
          status: nextStatus,
        };
      }),
    );
  }
  return (

    <main
      className={`min-h-screen px-4 py-6 bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100 ${theme === "dark" ? "dark" : ""
        }`}
    >
      
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reading Tracker</h1>
          <p className="mt-2 text-slate-600">
            Search for books and track your reading progress.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium"
        >
          Switch to {theme === "light" ? "Dark" : "Light"} Mode
        </button>
      </div>

      <SearchBar onSearch={handleSearch} />

      {searchQuery && <p>Last search: {searchQuery}</p>}

      <section className="mt-6">
        <h2 className="text-xl font-semibold text-slate-900">Search Results</h2>

        {isSearching && <p>Searching...</p>}

        {searchError && <p>{searchError}</p>}

        {!isSearching && !searchError && searchQuery && searchResults.length === 0 && (
          <p>No books found.</p>
        )}

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {searchResults.map((book) => (
            <SearchResultCard
              key={book.id}
              book={book}
              onAdd={handleAddBook}
              isAlreadyAdded={library.some((libraryBook) => libraryBook.id === book.id)}
            />
          ))}
        </div>
      </section>

      <StatsBar books={library} />

      <div>
        <button type="button" onClick={() => setStatusFilter("all")}>
          All
        </button>

        <button type="button" onClick={() => setStatusFilter("to-read")}>
          To Read
        </button>

        <button type="button" onClick={() => setStatusFilter("reading")}>
          Reading
        </button>

        <button type="button" onClick={() => setStatusFilter("finished")}>
          Finished
        </button>
      </div>

      <div>
        <label htmlFor="sort-by">Sort by: </label>
        <select
          id="sort-by"
          value={sortBy}
          onChange={(event) => setSortBy(event.target.value as SortBy)}
        >
          <option value="dateAdded">Date Added</option>
          <option value="title">Title</option>
          <option value="author">Author</option>
        </select>

        <label htmlFor="sort-direction"> Order: </label>
        <select
          id="sort-direction"
          value={sortDirection}
          onChange={(event) =>
            setSortDirection(event.target.value as SortDirection)
          }
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>
      </div>

      {sortedBooks.length === 0 && (
        <p>No books match this filter yet.</p>
      )}

      <section className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sortedBooks.map((book) => (
          <BookCard
            key={book.id}
            book={book}
            onDelete={handleDeleteBook}
            onStatusChange={handleStatusChange}
            onRate={handleRateBook}
          />
        ))}
      </section>
    </main>
  );

  function handleRateBook(bookId: string, rating: number) {
    setLibrary(
      library.map((book) => {
        if (book.id !== bookId) {
          return book;
        }

        return {
          ...book,
          rating,
        };
      }),
    );
  }
}

export default App;