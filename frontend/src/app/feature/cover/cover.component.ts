import { Component, Input } from '@angular/core';
import { Movie } from '../../models/movie';

@Component({
  selector: 'app-cover',
  templateUrl: './cover.component.html',
  styleUrls: ['./cover.component.scss'],
})
export class CoverComponent {
  @Input() movie!: Movie;
  failed = false;

  /** Dead Google covers load as a 1x1 image instead of failing. */
  onLoad(image: HTMLImageElement) {
    this.failed = image.naturalWidth <= 1;
  }
}
