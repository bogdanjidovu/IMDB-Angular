import { HttpTestingController } from '@angular/common/http/testing';
import { Movie } from './models/movie';

export function movie(id: number, name: string, rating: number): Movie {
  return { id, name, rating, cover: 'data:,', reviews: [] };
}

/** Answers the three catalogue requests with a small set of movies. */
export function flushCatalogue(http: HttpTestingController) {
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
