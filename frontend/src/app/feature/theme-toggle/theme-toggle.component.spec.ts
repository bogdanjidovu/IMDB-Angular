import { TestBed } from '@angular/core/testing';
import { load } from '../../services/storage';
import { ThemeToggleComponent } from './theme-toggle.component';

describe('ThemeToggleComponent', () => {
  const root = document.documentElement;
  const open = async () => {
    const fixture = TestBed.createComponent(ThemeToggleComponent);
    await fixture.whenStable();
    const button = fixture.nativeElement.querySelector('button');
    return { fixture, button };
  };

  beforeEach(() => localStorage.clear());
  afterEach(() => delete root.dataset['bsTheme']);

  it('should switch to dark and back, and remember it', async () => {
    const { fixture, button } = await open();
    expect(button.ariaLabel).toBe('Switch to dark mode');

    button.click();
    await fixture.whenStable();
    expect(root.dataset['bsTheme']).toBe('dark');
    expect(load('theme', '')).toBe('dark');
    expect(button.ariaLabel).toBe('Switch to light mode');

    button.click();
    expect(root.dataset['bsTheme']).toBe('light');
    expect(load('theme', '')).toBe('light');
  });

  it('should start from the theme that index.html picked', async () => {
    root.dataset['bsTheme'] = 'dark';
    const { button } = await open();
    expect(button.ariaLabel).toBe('Switch to light mode');
  });
});
