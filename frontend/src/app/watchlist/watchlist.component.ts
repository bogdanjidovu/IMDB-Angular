import {
  afterNextRender,
  Component,
  computed,
  ElementRef,
  inject,
  Injector,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { MovieCardComponent } from '../feature/movie-card/movie-card.component';
import { HeaderComponent } from '../header/header.component';
import { MovieService } from '../services/movie.service';
import { WatchlistService } from '../services/watchlist.service';

@Component({
  selector: 'app-watchlist',
  imports: [HeaderComponent, MovieCardComponent, RouterLink],
  templateUrl: './watchlist.component.html',
  styleUrl: './watchlist.component.scss',
})
export class WatchlistComponent {
  protected readonly movies = inject(MovieService);
  protected readonly watchlist = inject(WatchlistService);

  private readonly injector = inject(Injector);
  private readonly content =
    viewChild.required<ElementRef<HTMLElement>>('content');

  protected readonly saved = computed(() =>
    this.movies.all()?.filter(({ id }) => this.watchlist.has(id))
  );

  /**
   * The focused bookmark leaves the page with its card. Hand the focus to the
   * next one, or to "Browse movies" once the list is empty.
   */
  protected focusAfterRemoving(index: number) {
    afterNextRender(
      () => {
        const targets = this.content().nativeElement.querySelectorAll<HTMLElement>(
          '.save, .btn'
        );
        (targets[index] ?? targets[targets.length - 1])?.focus();
      },
      { injector: this.injector }
    );
  }
}
