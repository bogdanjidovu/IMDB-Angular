import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { ProfileService } from '../services/profile.service';
import { WatchlistService } from '../services/watchlist.service';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  const text = (selector: string) =>
    fixture.nativeElement.querySelector(selector)?.textContent.trim();

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    fixture = TestBed.createComponent(HeaderComponent);
    await fixture.whenStable();
  });

  it('should hide the count and initial until there is something to show', () => {
    expect(text('.count')).toBeUndefined();
    expect(text('.avatar')).toBe('');
  });

  it('should show the watchlist count and the initial', async () => {
    TestBed.inject(WatchlistService).toggle(1);
    TestBed.inject(ProfileService).save('Ada');
    await fixture.whenStable();
    expect(text('.count')).toBe('1');
    expect(text('.avatar')).toBe('A');
  });
});
