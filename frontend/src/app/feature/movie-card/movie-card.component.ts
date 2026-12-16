import { Component, Input } from '@angular/core';
import { Movie } from '../../models/movie';
import { WatchlistService } from '../../services/watchlist.service';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.scss'],
})
export class MovieCardComponent {
  @Input() movie!: Movie;

  constructor(public watchlist: WatchlistService) {}
}
