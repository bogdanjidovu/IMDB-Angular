import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FeatureModule } from '../feature.module';
import { StarRatingComponent } from './star-rating.component';

describe('StarRatingComponent', () => {
  let component: StarRatingComponent;
  let fixture: ComponentFixture<StarRatingComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [FeatureModule] });
    fixture = TestBed.createComponent(StarRatingComponent);
    component = fixture.componentInstance;
  });

  it('should show the score when read-only', () => {
    component.rating = 4.95;
    component.isReadOnly = true;
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('4.95');
    expect(fixture.nativeElement.querySelector('ngb-rating')).toBeNull();
  });

  it('should emit the chosen rating', (done) => {
    component.rating = 0;
    fixture.detectChanges();
    component.ratingChange.subscribe((rating) => {
      expect(rating).toBe(4);
      done();
    });
    fixture.nativeElement.querySelectorAll('svg')[3].parentElement.click();
  });
});
