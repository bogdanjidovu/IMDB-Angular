import { HttpClient } from '@angular/common/http';
import { computed, inject, Service } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { forkJoin } from 'rxjs';
import { Movie } from '../models/movie';

@Service()
export class MovieService {
  private readonly http = inject(HttpClient);

  private readonly data = rxResource({
    stream: () =>
      forkJoin({
        trending: this.http.get<Movie[]>('assets/data/trending-movies.json'),
        theatre: this.http.get<Movie[]>('assets/data/theatre-movies.json'),
        popular: this.http.get<Movie[]>('assets/data/popular-movies.json'),
        more: this.http.get<Movie[]>('assets/data/more-movies.json'),
      }),
  });

  /** The movies by section, undefined until they are loaded. */
  readonly catalogue = computed(() =>
    this.data.hasValue() ? this.data.value() : undefined
  );

  /** Every movie in one list, undefined until they are loaded. */
  readonly all = computed(() => {
    const catalogue = this.catalogue();
    return (
      catalogue && [
        ...catalogue.trending,
        ...catalogue.theatre,
        ...catalogue.popular,
        ...catalogue.more,
      ]
    );
  });

  readonly failed = computed(() => this.data.status() === 'error');

  retry() {
    this.data.reload();
  }
}
