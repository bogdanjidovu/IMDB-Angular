import { Component, OnInit } from '@angular/core';
import { Movie } from '../models/movie';
import { MovieService } from '../services/movie.service';
import { WatchlistService } from '../services/watchlist.service';

@Component({
  selector: 'app-watchlist',
  templateUrl: './watchlist.component.html',
  styleUrls: ['./watchlist.component.scss'],
})
export class WatchlistComponent implements OnInit {
  /** Set once, so a movie removed by mistake stays here to be added back. */
  saved?: Movie[];
  failed = false;

  constructor(
    private movies: MovieService,
    public watchlist: WatchlistService
  ) {}

  ngOnInit(): void {
    this.movies.movies$.subscribe({
      next: (movies) =>
        (this.saved = movies.filter(({ id }) => this.watchlist.has(id))),
      error: () => (this.failed = true),
    });
  }
}
