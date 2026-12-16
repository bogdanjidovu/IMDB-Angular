import { Injectable } from '@angular/core';
import { load, save } from './storage';

@Injectable({
  providedIn: 'root',
})
export class ProfileService {
  /** null before the welcome page is completed, '' when no name was given. */
  name = load<string | null>('name', null);

  save(name: string) {
    this.name = name.trim();
    save('name', this.name);
  }
}
