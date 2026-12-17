import { DOCUMENT, inject, Service, signal } from '@angular/core';
import { save } from './storage';

/** index.html picks the theme on load, this switches it. */
@Service()
export class ThemeService {
  private readonly root = inject(DOCUMENT).documentElement;

  readonly dark = signal(this.root.dataset['bsTheme'] === 'dark');

  toggle() {
    this.dark.update((dark) => !dark);
    const theme = this.dark() ? 'dark' : 'light';
    this.root.dataset['bsTheme'] = theme;
    save('theme', theme);
  }
}
