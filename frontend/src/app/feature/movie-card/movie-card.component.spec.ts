import { TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { WatchlistService } from '../../services/watchlist.service';
import { movie } from '../../testing';
import { FeatureModule } from '../feature.module';
import { MovieCardComponent } from './movie-card.component';

describe('MovieCardComponent', () => {
  it('should add the movie to the watchlist and remove it again', () => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [FeatureModule, RouterTestingModule],
    });
    const fixture = TestBed.createComponent(MovieCardComponent);
    fixture.componentInstance.movie = movie(3, 'Venom', 4);
    fixture.detectChanges();

    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('button');
    expect(button.getAttribute('aria-label')).toBe('Add to watchlist: Venom');

    button.click();
    fixture.detectChanges();
    expect(TestBed.inject(WatchlistService).has(3)).toBeTrue();
    expect(button.getAttribute('aria-label')).toBe(
      'Remove from watchlist: Venom'
    );

    button.click();
    expect(TestBed.inject(WatchlistService).has(3)).toBeFalse();
  });
});
