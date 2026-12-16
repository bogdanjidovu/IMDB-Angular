import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Movie } from './models/movie';

export const TEST_PROVIDERS = [
  provideHttpClient(),
  provideHttpClientTesting(),
  provideRouter([]),
];

export function movie(id: number, name: string, rating: number): Movie {
  return { id, name, rating, cover: 'data:,', reviews: [] };
}

/** Answers the three catalogue requests with a small set of movies. */
export function flushCatalogue() {
  const http = TestBed.inject(HttpTestingController);
  http
    .expectOne('assets/data/trending-movies.json')
    .flush([movie(1, 'Shrill', 4.4), movie(2, 'Pen15', 4.9)]);
  http
    .expectOne('assets/data/theatre-movies.json')
    .flush([movie(3, 'Venom', 4.6)]);
  http
    .expectOne('assets/data/popular-movies.json')
    .flush([movie(4, 'The Dark Knight', 4.2)]);
}
