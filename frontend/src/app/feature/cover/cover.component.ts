import { Component, input, signal } from '@angular/core';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-cover',
  templateUrl: './cover.component.html',
  styleUrl: './cover.component.scss',
})
export class CoverComponent {
  readonly movie = input.required<Movie>();
  protected readonly failed = signal(false);

  /** Dead Google covers load as a 1x1 image instead of failing. */
  onLoad(image: HTMLImageElement) {
    this.failed.set(image.naturalWidth <= 1);
  }
}
