import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { FeatureModule } from '../feature/feature.module';
import { HeaderComponent } from '../header/header.component';
import { WatchlistService } from '../services/watchlist.service';
import { flushCatalogue } from '../testing';
import { WatchlistComponent } from './watchlist.component';

describe('WatchlistComponent', () => {
  let fixture: ComponentFixture<WatchlistComponent>;

  const open = () => {
    fixture = TestBed.createComponent(WatchlistComponent);
    fixture.detectChanges();
    flushCatalogue(TestBed.inject(HttpTestingController));
    fixture.detectChanges();
  };
  const cards = () =>
    fixture.nativeElement.querySelectorAll('app-movie-card').length;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [FeatureModule, HttpClientTestingModule, RouterTestingModule],
      declarations: [HeaderComponent, WatchlistComponent],
    });
  });

  it('should point an empty watchlist to the movies', () => {
    open();
    expect(cards()).toBe(0);
    expect(fixture.nativeElement.querySelector('.content a').textContent).toBe(
      'Browse movies'
    );
  });

  it('should keep a removed movie on screen so it can be added back', () => {
    TestBed.inject(WatchlistService).toggle(3);
    open();
    expect(cards()).toBe(1);
    fixture.nativeElement.querySelector('app-movie-card button').click();
    fixture.detectChanges();
    expect(TestBed.inject(WatchlistService).count).toBe(0);
    expect(cards()).toBe(1);
  });
});
