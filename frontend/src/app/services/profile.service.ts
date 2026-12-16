import { Service, signal } from '@angular/core';
import { load, save } from './storage';

@Service()
export class ProfileService {
  /** null before the welcome page is completed, '' when no name was given. */
  readonly name = signal(load<string | null>('name', null));

  save(name: string) {
    this.name.set(name.trim());
    save('name', this.name());
  }
}
