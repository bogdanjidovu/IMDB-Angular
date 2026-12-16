import { Injectable } from '@angular/core';
import { Review } from '../models/movie';
import { load, save } from './storage';

/** The visitor's own reviews, one per movie, kept in this browser. */
@Injectable({
  providedIn: 'root',
})
export class ReviewService {
  private reviews = load<Record<number, Review>>('reviews', {});

  get(movieId: number): Review | undefined {
    return this.reviews[movieId];
  }

  set(movieId: number, review: Review) {
    this.reviews[movieId] = review;
    save('reviews', this.reviews);
  }

  remove(movieId: number) {
    delete this.reviews[movieId];
    save('reviews', this.reviews);
  }
}
