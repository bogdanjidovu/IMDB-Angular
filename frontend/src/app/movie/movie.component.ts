import { DatePipe } from '@angular/common';
import {
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  input,
  numberAttribute,
  signal,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { CoverComponent } from '../feature/cover/cover.component';
import { StarRatingComponent } from '../feature/star-rating/star-rating.component';
import { HeaderComponent } from '../header/header.component';
import { Review } from '../models/movie';
import { MovieService } from '../services/movie.service';
import { ProfileService } from '../services/profile.service';
import { ReviewService } from '../services/review.service';
import { WatchlistService } from '../services/watchlist.service';

@Component({
  selector: 'app-movie',
  imports: [
    CoverComponent,
    DatePipe,
    FormsModule,
    HeaderComponent,
    RouterLink,
    StarRatingComponent,
  ],
  templateUrl: './movie.component.html',
  styleUrl: './movie.component.scss',
})
export class MovieComponent {
  private readonly movies = inject(MovieService);
  private readonly reviews = inject(ReviewService);
  protected readonly profile = inject(ProfileService);
  protected readonly watchlist = inject(WatchlistService);

  private readonly mineTitle = viewChild<ElementRef<HTMLElement>>('mineTitle');

  /** Filled by the router from /movie/:id. */
  readonly id = input.required({ transform: numberAttribute });

  protected readonly movie = computed(() =>
    this.movies.all()?.find((movie) => movie.id === this.id())
  );
  protected readonly failed = computed(
    () => this.movies.failed() || (!!this.movies.all() && !this.movie())
  );

  /** The visitor's own review of this movie. */
  readonly mine = computed(() => this.reviews.get(this.id()));
  /** The last deleted review, offered back through Undo. */
  protected readonly deleted = signal<Review | undefined>(undefined);
  protected readonly editing = signal(false);
  readonly draftRating = signal(0);
  readonly draftText = signal('');
  protected readonly ratingMissing = signal(false);
  protected readonly status = signal('');

  constructor() {
    const title = inject(Title);
    effect(() => {
      if (this.movies.all()) {
        title.setTitle(
          `${this.movie()?.name ?? 'Movie not found'} · Movie Rater`
        );
      }
    });
  }

  submit() {
    this.ratingMissing.set(!this.draftRating());
    if (this.ratingMissing()) {
      document.querySelector<HTMLElement>('ngb-rating')?.focus();
      return;
    }

    this.keep({
      author: this.profile.name() ?? '',
      published_on: new Date().toISOString(),
      rating: this.draftRating(),
      review: this.draftText().trim(),
    });
    this.status.set('Your review was saved.');
  }

  edit() {
    this.draftRating.set(this.mine()?.rating ?? 0);
    this.draftText.set(this.mine()?.review ?? '');
    this.editing.set(true);
    this.status.set('');
    this.focusTitle();
  }

  cancel() {
    this.reset();
    this.focusTitle();
  }

  remove() {
    this.deleted.set(this.mine());
    this.reviews.remove(this.id());
    this.reset();
    this.status.set('Your review was deleted.');
    this.focusTitle();
  }

  undo() {
    const deleted = this.deleted();
    if (deleted) {
      this.keep(deleted);
      this.status.set('Your review is back.');
    }
  }

  private keep(review: Review) {
    this.reviews.set(this.id(), review);
    this.deleted.set(undefined);
    this.reset();
    this.focusTitle();
  }

  private reset() {
    this.editing.set(false);
    this.ratingMissing.set(false);
    this.draftRating.set(0);
    this.draftText.set('');
  }

  private focusTitle() {
    this.mineTitle()?.nativeElement.focus();
  }
}
