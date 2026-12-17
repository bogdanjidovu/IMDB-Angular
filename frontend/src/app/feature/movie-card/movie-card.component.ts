import { Component, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Movie } from '../../models/movie';
import { WatchlistService } from '../../services/watchlist.service';
import { CoverComponent } from '../cover/cover.component';
import { StarRatingComponent } from '../star-rating/star-rating.component';

@Component({
  selector: 'app-movie-card',
  imports: [CoverComponent, RouterLink, StarRatingComponent],
  templateUrl: './movie-card.component.html',
  styleUrl: './movie-card.component.scss',
})
export class MovieCardComponent {
  readonly movie = input.required<Movie>();
  readonly toggled = output();
  protected readonly watchlist = inject(WatchlistService);

  protected toggle() {
    this.watchlist.toggle(this.movie().id);
    this.toggled.emit();
  }
}
