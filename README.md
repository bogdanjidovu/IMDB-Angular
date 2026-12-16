# Movie Rater

Browse movies, see their ratings and write your own reviews. Inspired by IMDb, and not affiliated with it.

The app is built in Angular and this is just the frontend part of the application.

It is a frontend-only Angular 22 app: the movies come from JSON files, and reviews and the watchlist are saved in the browser.

## Features

- Search movies by title and sort them by rating or title
- Rate and review a movie, then edit or delete the review
- Keep a watchlist
- Works on phones and with the keyboard

## Screenshots

Welcome page
![Welcome page with a name field](/frontend/src/assets/images/readme1.jpg?raw=true)

Movies
![Movie posters with search, sorting and the all time popular list](/frontend/src/assets/images/readme2.jpg?raw=true)

Movie page
![Movie page with its rating, a personal review and other reviews](/frontend/src/assets/images/readme3.jpg?raw=true)

## Start the application

You need Node 24.15 or newer (or 22.22.3 or newer on Node 22).

```
cd frontend
npm install
npm start
```

Then open http://localhost:4200. Run the unit tests with `npm test`.
