import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { FeatureModule } from '../feature/feature.module';
import { HeaderComponent } from '../header/header.component';
import { flushCatalogue } from '../testing';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;
  let http: HttpTestingController;

  const cards = (): string[] =>
    Array.from<HTMLElement>(
      fixture.nativeElement.querySelectorAll('app-movie-card .name')
    ).map((name) => name.textContent!.trim());

  const update = async (...args: Parameters<HomeComponent['update']>) => {
    fixture.ngZone!.run(() => component.update(...args));
    await fixture.whenStable();
    fixture.detectChanges();
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [
        FeatureModule,
        FormsModule,
        HttpClientTestingModule,
        RouterTestingModule,
      ],
      declarations: [HeaderComponent, HomeComponent],
    });
    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  it('should show the sections by default', () => {
    flushCatalogue(http);
    fixture.detectChanges();
    expect(cards()).toEqual(['Shrill', 'Pen15', 'Venom']);
    expect(fixture.nativeElement.querySelectorAll('.popular li').length).toBe(1);
  });

  it('should search every section, ignoring case', async () => {
    flushCatalogue(http);
    await update(' dark ', 'featured');
    expect(cards()).toEqual(['The Dark Knight']);
  });

  it('should sort by rating and by title', async () => {
    flushCatalogue(http);
    await update('', 'rating');
    expect(cards()).toEqual(['Pen15', 'Venom', 'Shrill', 'The Dark Knight']);
    await update('', 'title');
    expect(cards()).toEqual(['Pen15', 'Shrill', 'The Dark Knight', 'Venom']);
    await update('e', 'title');
    expect(cards()).toEqual(['Pen15', 'The Dark Knight', 'Venom']);
  });

  it('should let the visitor retry after a failed load', () => {
    http.expectOne('assets/data/trending-movies.json').error(
      new ProgressEvent('error')
    );
    fixture.detectChanges();
    fixture.nativeElement.querySelector('[role="alert"] button').click();
    http.match('assets/data/theatre-movies.json');
    expect(component.failed).toBeFalse();
    expect(http.match('assets/data/trending-movies.json').length).toBe(1);
  });
});
