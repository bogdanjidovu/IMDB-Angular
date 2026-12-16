import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { ActivatedRoute } from '@angular/router';
import { Movie, Review } from '../models/movie';
import { MovieService } from '../services/movie.service';
import { ProfileService } from '../services/profile.service';
import { ReviewService } from '../services/review.service';
import { WatchlistService } from '../services/watchlist.service';

@Component({
  selector: 'app-movie',
  templateUrl: './movie.component.html',
  styleUrls: ['./movie.component.scss'],
})
export class MovieComponent implements OnInit {
  @ViewChild('mineTitle') mineTitle?: ElementRef<HTMLElement>;

  movie?: Movie;
  failed = false;

  /** The visitor's own review of this movie. */
  mine?: Review;
  /** The last deleted review, offered back through Undo. */
  deleted?: Review;
  editing = false;
  draft = { rating: 0, review: '' };
  ratingMissing = false;
  status = '';

  constructor(
    private route: ActivatedRoute,
    private title: Title,
    private movies: MovieService,
    private reviews: ReviewService,
    public profile: ProfileService,
    public watchlist: WatchlistService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.params['id']);
    this.movies.movies$.subscribe({
      next: (movies) => {
        this.movie = movies.find((movie) => movie.id === id);
        this.failed = !this.movie;
        this.mine = this.reviews.get(id);
        this.title.setTitle(
          `${this.movie?.name ?? 'Movie not found'} · Movie Rater`
        );
      },
      error: () => (this.failed = true),
    });
  }

  submit() {
    this.ratingMissing = !this.draft.rating;
    if (this.ratingMissing) {
      document.querySelector<HTMLElement>('ngb-rating')?.focus();
      return;
    }

    this.keep({
      author: this.profile.name ?? '',
      published_on: new Date().toISOString(),
      rating: this.draft.rating,
      review: this.draft.review.trim(),
    });
    this.status = 'Your review was saved.';
  }

  edit() {
    this.draft = {
      rating: this.mine?.rating ?? 0,
      review: this.mine?.review ?? '',
    };
    this.editing = true;
    this.status = '';
    this.mineTitle?.nativeElement.focus();
  }

  cancel() {
    this.reset();
    this.mineTitle?.nativeElement.focus();
  }

  remove() {
    this.deleted = this.mine;
    this.mine = undefined;
    this.reviews.remove(this.movie!.id);
    this.reset();
    this.status = 'Your review was deleted.';
    this.mineTitle?.nativeElement.focus();
  }

  undo() {
    if (this.deleted) {
      this.keep(this.deleted);
      this.status = 'Your review is back.';
    }
  }

  private keep(review: Review) {
    this.reviews.set(this.movie!.id, review);
    this.mine = review;
    this.deleted = undefined;
    this.reset();
    this.mineTitle?.nativeElement.focus();
  }

  private reset() {
    this.editing = false;
    this.ratingMissing = false;
    this.draft = { rating: 0, review: '' };
  }
}
