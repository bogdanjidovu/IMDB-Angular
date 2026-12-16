import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-star-rating',
  templateUrl: './star-rating.component.html',
  styleUrls: ['./star-rating.component.scss'],
})
export class StarRatingComponent {
  @Input() rating: any;
  @Input() isReadOnly: boolean = false;
  /** Id of the visible error message, when the chosen rating is invalid. */
  @Input() errorId = '';
  @Output() ratingChange = new EventEmitter<number>();
}
