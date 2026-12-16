import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { FeatureModule } from '../feature/feature.module';
import { HeaderComponent } from '../header/header.component';
import { ReviewService } from '../services/review.service';
import { flushCatalogue } from '../testing';
import { MovieComponent } from './movie.component';

describe('MovieComponent', () => {
  let component: MovieComponent;
  let fixture: ComponentFixture<MovieComponent>;

  const open = (id: string) => {
    TestBed.overrideProvider(ActivatedRoute, {
      useValue: { snapshot: { params: { id } } },
    });
    fixture = TestBed.createComponent(MovieComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    flushCatalogue(TestBed.inject(HttpTestingController));
    fixture.detectChanges();
  };
  const text = (selector: string) =>
    fixture.nativeElement.querySelector(selector)?.textContent.trim();

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [
        FeatureModule,
        FormsModule,
        HttpClientTestingModule,
        RouterTestingModule,
      ],
      declarations: [HeaderComponent, MovieComponent],
    });
  });

  it('should say so when the movie does not exist', () => {
    open('999');
    expect(text('h1')).toBe('We couldn’t find this movie');
  });

  it('should ask for a rating before saving', () => {
    open('3');
    component.submit();
    fixture.detectChanges();
    expect(text('#rating-error')).toBe('Choose a rating from 1 to 5');
    expect(component.mine).toBeUndefined();
  });

  it('should save, edit, delete and restore a review', () => {
    open('3');
    const saved = () => TestBed.inject(ReviewService).get(3);

    component.draft = { rating: 4, review: ' Fun ' };
    component.submit();
    fixture.detectChanges();
    expect(text('h2')).toBe('Your review');
    expect(text('.mine .review-text')).toBe('Fun');
    expect(saved()?.rating).toBe(4);

    component.edit();
    expect(component.draft).toEqual({ rating: 4, review: 'Fun' });
    component.draft.rating = 2;
    component.submit();
    expect(saved()?.rating).toBe(2);

    component.remove();
    fixture.detectChanges();
    expect(saved()).toBeUndefined();
    expect(text('h2')).toBe('Rate this movie');

    fixture.nativeElement.querySelector('.undo').click();
    expect(saved()?.rating).toBe(2);
  });
});
