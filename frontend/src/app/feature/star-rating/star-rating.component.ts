import { DecimalPipe, NgTemplateOutlet } from '@angular/common';
import { Component, input, model } from '@angular/core';
import { NgbRating } from '@ng-bootstrap/ng-bootstrap/rating';

@Component({
  selector: 'app-star-rating',
  imports: [DecimalPipe, NgbRating, NgTemplateOutlet],
  templateUrl: './star-rating.component.html',
  styleUrl: './star-rating.component.scss',
})
export class StarRatingComponent {
  readonly rating = model.required<number>();
  readonly isReadOnly = input(false);
  /** Id of the visible error message, when the chosen rating is invalid. */
  readonly errorId = input('');
}
