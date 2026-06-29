export type BookStatus = "to-read" | "reading" | "finished";

export type StatusFilter = "all" | BookStatus;

export type SortBy = "title" | "author" | "dateAdded";

export type SortDirection = "asc" | "desc";

export type Theme = "light" | "dark";

export type Book = {
    id: string;
    title: string;
    author: string;
    firstPublishYear?: number;
    coverUrl?: string;
    status: BookStatus;
    rating?: number;
    dateAdded: string;
};

export type OpenLibraryBook = {
    key: string;
    title: string;
    author_name?: string[];
    first_publish_year?: number;
    cover_i?: number;
};

export type OpenLibrarySearchResponse = {
    docs: OpenLibraryBook[];
};