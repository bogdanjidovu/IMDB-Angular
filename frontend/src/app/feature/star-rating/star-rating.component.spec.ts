import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StarRatingComponent } from './star-rating.component';

describe('StarRatingComponent', () => {
  let fixture: ComponentFixture<StarRatingComponent>;

  beforeEach(() => {
    fixture = TestBed.createComponent(StarRatingComponent);
  });

  it('should show the score when read-only', () => {
    fixture.componentRef.setInput('rating', 4.95);
    fixture.componentRef.setInput('isReadOnly', true);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('4.95');
    expect(fixture.nativeElement.querySelector('ngb-rating')).toBeNull();
  });

  it('should emit the chosen rating', async () => {
    fixture.componentRef.setInput('rating', 0);
    fixture.detectChanges();
    const chosen = new Promise<number>((resolve) =>
      fixture.componentInstance.rating.subscribe(resolve)
    );
    fixture.nativeElement.querySelectorAll('svg')[3].parentElement.click();
    expect(await chosen).toBe(4);
  });
});
