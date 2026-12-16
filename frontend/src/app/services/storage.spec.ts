import { ProfileService } from './profile.service';
import { ReviewService } from './review.service';
import { load } from './storage';
import { WatchlistService } from './watchlist.service';

// A new instance reads localStorage again, like a page reload does.
describe('Saved data', () => {
  beforeEach(() => localStorage.clear());

  it('should keep the name, and tell "skipped" from "not asked yet"', () => {
    expect(new ProfileService().name()).toBeNull();
    new ProfileService().save('  ');
    expect(new ProfileService().name()).toBe('');
    new ProfileService().save(' Ada ');
    expect(new ProfileService().name()).toBe('Ada');
  });

  it('should keep the watchlist', () => {
    const watchlist = new WatchlistService();
    watchlist.toggle(1);
    watchlist.toggle(2);
    watchlist.toggle(1);
    expect(new WatchlistService().has(1)).toBeFalse();
    expect(new WatchlistService().has(2)).toBeTrue();
    expect(new WatchlistService().count()).toBe(1);
  });

  it('should keep and remove reviews', () => {
    const review = { author: '', published_on: '', review: 'Great', rating: 5 };
    new ReviewService().set(7, review);
    expect(new ReviewService().get(7)).toEqual(review);
    new ReviewService().remove(7);
    expect(new ReviewService().get(7)).toBeUndefined();
  });

  it('should ignore damaged data', () => {
    localStorage.setItem('movie-rater:watchlist', '{oops');
    expect(load('watchlist', [])).toEqual([]);
  });
});
