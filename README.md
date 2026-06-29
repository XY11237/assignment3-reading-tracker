# Reading Tracker

A single-page React reading tracker for CSCI 39548 Assignment 3.

## Features

- Search for books using the Open Library API
- Add books to a personal library
- Prevent duplicate books from being added
- Move books through reading statuses: To Read, Reading, and Finished
- Rate finished books from 1 to 5
- Delete books from the library
- Filter the library by reading status
- Sort books by title, author, or date added
- View reading statistics
- Save the library and theme preference with localStorage
- Toggle between light mode and dark mode
- Responsive layout for mobile and desktop screens

## Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS

````md
## How to Run

```bash
npm install
npm run dev
```

Then open the local URL shown in the terminal.

## API

Book search data comes from the Open Library Search API. The app sends the user's search term to the API and displays up to 10 matching books.

## Notes

This project was built with React components, props, state, `useEffect`, `fetch`, localStorage, and Tailwind utility classes.