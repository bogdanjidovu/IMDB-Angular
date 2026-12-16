import { ComponentFixture, TestBed } from '@angular/core/testing';
import { movie } from '../../testing';
import { FeatureModule } from '../feature.module';
import { CoverComponent } from './cover.component';

describe('CoverComponent', () => {
  let fixture: ComponentFixture<CoverComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [FeatureModule] });
    fixture = TestBed.createComponent(CoverComponent);
    fixture.componentInstance.movie = movie(1, 'Gladiator', 4);
    fixture.detectChanges();
  });

  it('should show the first letter when the image is a 1x1 placeholder', () => {
    fixture.componentInstance.onLoad({ naturalWidth: 1 } as HTMLImageElement);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('img')).toBeNull();
    expect(fixture.nativeElement.textContent.trim()).toBe('G');
  });

  it('should keep a real image', () => {
    fixture.componentInstance.onLoad({ naturalWidth: 180 } as HTMLImageElement);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('img')).not.toBeNull();
  });
});
