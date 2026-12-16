import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WatchlistService } from '../services/watchlist.service';
import { flushCatalogue, TEST_PROVIDERS } from '../testing';
import { WatchlistComponent } from './watchlist.component';

describe('WatchlistComponent', () => {
  let fixture: ComponentFixture<WatchlistComponent>;

  const open = async () => {
    fixture = TestBed.createComponent(WatchlistComponent);
    fixture.detectChanges();
    flushCatalogue();
    await fixture.whenStable();
  };
  const cards = () =>
    fixture.nativeElement.querySelectorAll('app-movie-card').length;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: TEST_PROVIDERS });
  });

  it('should point an empty watchlist to the movies', async () => {
    await open();
    expect(cards()).toBe(0);
    expect(fixture.nativeElement.querySelector('.content a').textContent).toBe(
      'Browse movies'
    );
  });

  it('should keep a removed movie on screen so it can be added back', async () => {
    TestBed.inject(WatchlistService).toggle(3);
    await open();
    expect(cards()).toBe(1);
    fixture.nativeElement.querySelector('app-movie-card button').click();
    await fixture.whenStable();
    expect(TestBed.inject(WatchlistService).count()).toBe(0);
    expect(cards()).toBe(1);
  });
});
