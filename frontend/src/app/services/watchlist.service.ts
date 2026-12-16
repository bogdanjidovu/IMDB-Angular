import { computed, Service, signal } from '@angular/core';
import { load, save } from './storage';

@Service()
export class WatchlistService {
  private readonly ids = signal(load<number[]>('watchlist', []));

  readonly count = computed(() => this.ids().length);

  has(id: number) {
    return this.ids().includes(id);
  }

  toggle(id: number) {
    this.ids.update((ids) =>
      ids.includes(id) ? ids.filter((saved) => saved !== id) : [...ids, id]
    );
    save('watchlist', this.ids());
  }
}
