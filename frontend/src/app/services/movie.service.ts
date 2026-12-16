import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { forkJoin, map, shareReplay } from 'rxjs';
import { Movie } from '../models/movie';

@Injectable({
  providedIn: 'root',
})
export class MovieService {
  readonly catalogue$ = forkJoin({
    trending: this.http.get<Movie[]>('assets/data/trending-movies.json'),
    theatre: this.http.get<Movie[]>('assets/data/theatre-movies.json'),
    popular: this.http.get<Movie[]>('assets/data/popular-movies.json'),
  }).pipe(shareReplay(1));

  readonly movies$ = this.catalogue$.pipe(
    map(({ trending, theatre, popular }) => [
      ...trending,
      ...theatre,
      ...popular,
    ])
  );

  constructor(private http: HttpClient) {}
}
