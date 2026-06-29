export type BookStatus = "to-read" | "reading" | "finished";

export type StatusFilter = "all" | BookStatus;

export type SortBy = "title" | "author" | "dateAdded";

export type SortDirection = "asc" | "desc";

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