import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { ReviewService } from '../services/review.service';
import { flushCatalogue, TEST_PROVIDERS } from '../testing';
import { MovieComponent } from './movie.component';

describe('MovieComponent', () => {
  let component: MovieComponent;
  let fixture: ComponentFixture<MovieComponent>;

  const open = async (id: string) => {
    fixture = TestBed.createComponent(MovieComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('id', id);
    fixture.detectChanges();
    flushCatalogue();
    await fixture.whenStable();
  };
  const text = (selector: string) =>
    fixture.nativeElement.querySelector(selector)?.textContent.trim();

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: TEST_PROVIDERS });
  });

  it('should say so when the movie does not exist', async () => {
    await open('999');
    expect(text('h1')).toBe('We couldn’t find this movie');
    expect(TestBed.inject(Title).getTitle()).toBe(
      'Movie not found · Movie Rater'
    );
  });

  it('should ask for a rating before saving', async () => {
    await open('3');
    component.submit();
    await fixture.whenStable();
    expect(text('#rating-error')).toBe('Choose a rating from 1 to 5');
    expect(component.mine()).toBeUndefined();
  });

  it('should save, edit, delete and restore a review', async () => {
    await open('3');
    const saved = () => TestBed.inject(ReviewService).get(3);

    component.draftRating.set(4);
    component.draftText.set(' Fun ');
    component.submit();
    await fixture.whenStable();
    expect(text('h2')).toBe('Your review');
    expect(text('.mine .review-text')).toBe('Fun');
    expect(saved()?.rating).toBe(4);

    component.edit();
    expect(component.draftRating()).toBe(4);
    expect(component.draftText()).toBe('Fun');
    component.draftRating.set(2);
    component.submit();
    expect(saved()?.rating).toBe(2);

    component.remove();
    await fixture.whenStable();
    expect(saved()).toBeUndefined();
    expect(text('h2')).toBe('Rate this movie');

    fixture.nativeElement.querySelector('.undo').click();
    expect(saved()?.rating).toBe(2);
  });
});
