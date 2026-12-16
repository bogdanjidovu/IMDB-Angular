import { Service, signal } from '@angular/core';
import { Review } from '../models/movie';
import { load, save } from './storage';

/** The visitor's own reviews, one per movie, kept in this browser. */
@Service()
export class ReviewService {
  private readonly reviews = signal(
    load<Record<number, Review>>('reviews', {})
  );

  get(movieId: number): Review | undefined {
    return this.reviews()[movieId];
  }

  set(movieId: number, review: Review) {
    this.reviews.update((reviews) => ({ ...reviews, [movieId]: review }));
    save('reviews', this.reviews());
  }

  remove(movieId: number) {
    this.reviews.update(({ [movieId]: removed, ...others }) => others);
    save('reviews', this.reviews());
  }
}
