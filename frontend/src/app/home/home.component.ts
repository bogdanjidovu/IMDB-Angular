import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { Catalogue, Movie } from '../models/movie';
import { MovieService } from '../services/movie.service';

type Sort = 'featured' | 'rating' | 'title';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
})
export class HomeComponent implements OnInit, OnDestroy {
  catalogue?: Catalogue;
  failed = false;
  results: Movie[] = [];

  query = '';
  sort: Sort = 'featured';

  private params?: Subscription;

  constructor(
    private movies: MovieService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  /** The default view shows the sections; searching or sorting shows a list. */
  get isFeatured() {
    return !this.query.trim() && this.sort === 'featured';
  }

  ngOnInit(): void {
    this.load();
    // Kept in the URL so that coming back from a movie restores the list.
    this.params = this.route.queryParamMap.subscribe((params) => {
      const sort = params.get('sort');
      this.query = params.get('q') ?? '';
      this.sort = sort === 'rating' || sort === 'title' ? sort : 'featured';
      this.updateResults();
    });
  }

  ngOnDestroy(): void {
    this.params?.unsubscribe();
  }

  load() {
    this.failed = false;
    this.movies.catalogue$.subscribe({
      next: (catalogue) => {
        this.catalogue = catalogue;
        this.updateResults();
      },
      error: () => (this.failed = true),
    });
  }

  update(query: string, sort: Sort) {
    this.query = query;
    this.sort = sort;
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: query || null,
        sort: sort === 'featured' ? null : sort,
      },
      replaceUrl: true,
    });
  }

  private updateResults() {
    if (!this.catalogue) {
      return;
    }
    const { trending, theatre, popular } = this.catalogue;
    const query = this.query.trim().toLowerCase();
    this.results = [...trending, ...theatre, ...popular].filter((movie) =>
      movie.name.toLowerCase().includes(query)
    );
    if (this.sort === 'rating') {
      this.results.sort((a, b) => b.rating - a.rating);
    }
    if (this.sort === 'title') {
      this.results.sort((a, b) => a.name.localeCompare(b.name));
    }
  }
}
