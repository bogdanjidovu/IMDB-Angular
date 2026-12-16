import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { ProfileService } from '../services/profile.service';
import { WatchlistService } from '../services/watchlist.service';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  const text = (selector: string) =>
    fixture.nativeElement.querySelector(selector)?.textContent.trim();

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [HeaderComponent],
    });
    fixture = TestBed.createComponent(HeaderComponent);
    fixture.detectChanges();
  });

  it('should hide the count and initial until there is something to show', () => {
    expect(text('.count')).toBeUndefined();
    expect(text('.avatar')).toBe('');
  });

  it('should show the watchlist count and the initial', () => {
    TestBed.inject(WatchlistService).toggle(1);
    TestBed.inject(ProfileService).save('Ada');
    fixture.detectChanges();
    expect(text('.count')).toBe('1');
    expect(text('.avatar')).toBe('A');
  });
});
