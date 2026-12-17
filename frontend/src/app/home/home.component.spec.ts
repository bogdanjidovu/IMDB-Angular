import { HttpTestingController } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { flushCatalogue, TEST_PROVIDERS } from '../testing';
import { HomeComponent } from './home.component';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;

  const cards = (): string[] =>
    Array.from<HTMLElement>(
      fixture.nativeElement.querySelectorAll('app-movie-card .name')
    ).map((name) => name.textContent.trim());

  const update = async (...args: Parameters<HomeComponent['update']>) => {
    fixture.componentInstance.update(...args);
    await fixture.whenStable();
  };

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: TEST_PROVIDERS });
    fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
  });

  it('should show the sections by default', async () => {
    flushCatalogue();
    await fixture.whenStable();
    expect(cards()).toEqual(['Shrill', 'Pen15', 'Venom', 'Amélie']);
    expect(fixture.nativeElement.querySelectorAll('.popular li').length).toBe(
      1
    );
  });

  it('should search every section, ignoring case', async () => {
    flushCatalogue();
    await update(' dark ', 'featured');
    expect(cards()).toEqual(['The Dark Knight']);
  });

  it('should find accented titles with or without the accent', async () => {
    flushCatalogue();
    await update('amelie', 'featured');
    expect(cards()).toEqual(['Amélie']);
    await update('Amélie', 'featured');
    expect(cards()).toEqual(['Amélie']);
  });

  it('should link to the full list', async () => {
    flushCatalogue();
    await fixture.whenStable();
    const link = fixture.nativeElement.querySelector('.see-all');
    expect(link.textContent.trim()).toBe('See all 5 movies');
    expect(link.getAttribute('href')).toBe('/home?sort=title');
  });

  it('should sort by rating and by title', async () => {
    flushCatalogue();
    await update('', 'rating');
    expect(cards()).toEqual([
      'Pen15',
      'Venom',
      'Shrill',
      'The Dark Knight',
      'Amélie',
    ]);
    await update('', 'title');
    expect(cards()).toEqual([
      'Amélie',
      'Pen15',
      'Shrill',
      'The Dark Knight',
      'Venom',
    ]);
    await update('en', 'title');
    expect(cards()).toEqual(['Pen15', 'Venom']);
  });

  it('should restore the list from the URL', async () => {
    flushCatalogue();
    fixture.componentRef.setInput('q', 'en');
    fixture.componentRef.setInput('sort', 'title');
    await fixture.whenStable();
    expect(cards()).toEqual(['Pen15', 'Venom']);
    expect(fixture.nativeElement.querySelector('input').value).toBe('en');
  });

  it('should let the visitor retry after a failed load', async () => {
    const http = TestBed.inject(HttpTestingController);
    http
      .expectOne('assets/data/trending-movies.json')
      .error(new ProgressEvent('error'));
    http.match(() => true); // The others were cancelled.
    await fixture.whenStable();
    fixture.nativeElement.querySelector('[role="alert"] button').click();
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="alert"]')).toBeNull();

    flushCatalogue();
    await fixture.whenStable();
    expect(cards().length).toBe(4);
  });
});
