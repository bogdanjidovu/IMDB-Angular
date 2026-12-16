import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { WatchlistService } from '../../services/watchlist.service';
import { movie } from '../../testing';
import { MovieCardComponent } from './movie-card.component';

describe('MovieCardComponent', () => {
  it('should add the movie to the watchlist and remove it again', async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(MovieCardComponent);
    fixture.componentRef.setInput('movie', movie(3, 'Venom', 4));
    await fixture.whenStable();

    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('button');
    expect(button.getAttribute('aria-label')).toBe('Add to watchlist: Venom');

    button.click();
    await fixture.whenStable();
    expect(TestBed.inject(WatchlistService).has(3)).toBeTrue();
    expect(button.getAttribute('aria-label')).toBe(
      'Remove from watchlist: Venom'
    );

    button.click();
    expect(TestBed.inject(WatchlistService).has(3)).toBeFalse();
  });
});
