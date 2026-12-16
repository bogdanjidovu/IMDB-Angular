import { Component, computed, inject, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieCardComponent } from '../feature/movie-card/movie-card.component';
import { HeaderComponent } from '../header/header.component';
import { MovieService } from '../services/movie.service';
import { WatchlistService } from '../services/watchlist.service';

@Component({
  selector: 'app-watchlist',
  imports: [HeaderComponent, MovieCardComponent, RouterLink],
  templateUrl: './watchlist.component.html',
  styleUrl: './watchlist.component.scss',
})
export class WatchlistComponent {
  protected readonly movies = inject(MovieService);
  protected readonly watchlist = inject(WatchlistService);

  /** Untracked, so a movie removed by mistake stays here to be added back. */
  protected readonly saved = computed(() => {
    const movies = this.movies.all();
    return untracked(() => movies?.filter(({ id }) => this.watchlist.has(id)));
  });
}
