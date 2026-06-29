import { useState } from "react";

type SearchBarProps = {
    onSearch: (query: string) => void;
};

function SearchBar({ onSearch }: SearchBarProps) {
    const [query, setQuery] = useState("");

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (query.trim() === "") {
            return;
        }

        onSearch(query.trim());
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="book-search">Search books</label>

            <input
                id="book-search"
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search by title or author"
            />

            <button type="submit">Search</button>
        </form>
    );
}

export default SearchBar;