import { Component, inject, input } from '@angular/core';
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
  protected readonly watchlist = inject(WatchlistService);
}
