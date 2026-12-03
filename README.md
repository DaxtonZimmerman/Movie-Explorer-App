# Movie Explorer App

## Description

This is the React movie-search version of my NOTFLIX project. It keeps the red and black branding and reuses the original site's hero artwork. I can search real movies through OMDb and see their titles, posters, and release years.

## Run the app

```bash
npm install
npm run dev
```

Open the localhost address printed in the terminal. `npm run build` creates the production build, and `npm test` runs the existing hook and component checks.

The app uses the shared OMDb class key from the assignment. If it expires or reaches its daily limit, copy `.env.example` to `.env.local`, add an active key to `VITE_OMDB_API_KEY`, and restart Vite. A frontend API key is visible in browser requests.

## Features

- A controlled input that updates the search term.
- `useMovies(searchTerm)` with `useEffect`, `fetch`, and `async/await`.
- Loading, error, and no-results messages.
- A responsive grid with each movie's title, poster, and year.
- A fallback when a poster is missing or won't load.
- A 400 ms wait after typing to reduce API requests.
- Cleanup that cancels old requests and pending timers.
- Featured picks from five preset searches when the search is empty.
- Movie cards that open the matching IMDb page.

Search shows the first page of results, up to ten movies. Featured picks combine Batman, Interstellar, Spider-Man, Harry Potter, and Toy Story searches and remove duplicate movies.

## Component structure

```text
App
  SearchBar
  StatusMessage
  MovieList
    MovieCard

hooks/
  useMovies.js
```

`App` owns the search term. `SearchBar` gets that value and the change handler through props. The custom hook handles requests, results, loading, errors, and cleanup. The components handle what shows up on the screen. `MovieCard` also tracks whether its poster image failed.

## Reflection

1. **Why is data fetching placed inside a custom hook?** It keeps the API code together and makes the components easier to follow. I can use `useMovies` somewhere else without copying all the fetch and loading code.

2. **What does your `useEffect` depend on?** It depends on `[searchTerm]`. When the search changes, React cleans up the old effect and starts one for the new search. Clearing the input loads the featured picks again.

3. **How did you handle loading and error states?** The hook stores `movies`, `loading`, and `error`. It clears the old results, starts loading, and catches network or API errors. `StatusMessage` shows what is happening. If the API says no movies were found, I show the empty state instead of treating it like a broken request.

4. **What part of the app was most difficult?** The trickiest part is keeping an older request from replacing a newer search. The cleanup clears the timer and aborts the old request. The hook also checks that the request hasn't been aborted before updating state.

5. **What would you improve next?** I'd add a next-page button so I can see more than the first ten movies. Saving favorites in the browser would also be useful.

## Artwork and sources

The hero image comes from my [original NOTFLIX project](https://github.com/DaxtonZimmerman/Notflix). That project's parody artwork was AI-generated. Search-result posters and movie information come from [OMDb](https://www.omdbapi.com/). The React edition uses the existing Movie-Explorer-App repository.
