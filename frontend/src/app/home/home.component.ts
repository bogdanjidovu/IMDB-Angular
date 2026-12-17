import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MovieCardComponent } from '../feature/movie-card/movie-card.component';
import { StarRatingComponent } from '../feature/star-rating/star-rating.component';
import { HeaderComponent } from '../header/header.component';
import { MovieService } from '../services/movie.service';

type Sort = 'featured' | 'rating' | 'title';

/** Lowercase and without accents, so that "amelie" finds "Amélie". */
const plain = (text: string) =>
  text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

@Component({
  selector: 'app-home',
  imports: [
    FormsModule,
    HeaderComponent,
    MovieCardComponent,
    RouterLink,
    StarRatingComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  protected readonly movies = inject(MovieService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  // The router fills these from ?q= and ?sort=, so that coming back from a
  // movie restores the list.
  readonly urlQuery = input<string>(undefined, { alias: 'q' });
  readonly urlSort = input<string>(undefined, { alias: 'sort' });

  protected readonly query = linkedSignal(() => this.urlQuery() ?? '');
  protected readonly sort = linkedSignal<Sort>(() => {
    const sort = this.urlSort();
    return sort === 'rating' || sort === 'title' ? sort : 'featured';
  });

  /** The default view shows the sections; searching or sorting shows a list. */
  protected readonly isFeatured = computed(
    () => !this.query().trim() && this.sort() === 'featured'
  );

  protected readonly results = computed(() => {
    const query = plain(this.query().trim());
    const results = (this.movies.all() ?? []).filter((movie) =>
      plain(movie.name).includes(query)
    );
    switch (this.sort()) {
      case 'rating':
        return results.sort((a, b) => b.rating - a.rating);
      case 'title':
        return results.sort((a, b) => a.name.localeCompare(b.name));
      default:
        return results;
    }
  });

  update(query: string, sort: Sort) {
    this.query.set(query);
    this.sort.set(sort);
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: query || null,
        sort: sort === 'featured' ? null : sort,
      },
      replaceUrl: true,
    });
  }
}
