import { Injectable } from '@angular/core';
import { load, save } from './storage';

@Injectable({
  providedIn: 'root',
})
export class WatchlistService {
  private ids = load<number[]>('watchlist', []);

  get count() {
    return this.ids.length;
  }

  has(id: number) {
    return this.ids.includes(id);
  }

  toggle(id: number) {
    this.ids = this.has(id)
      ? this.ids.filter((saved) => saved !== id)
      : [...this.ids, id];
    save('watchlist', this.ids);
  }
}
