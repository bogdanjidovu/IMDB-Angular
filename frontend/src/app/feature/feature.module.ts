import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { NgbRatingModule } from '@ng-bootstrap/ng-bootstrap';
import { CoverComponent } from './cover/cover.component';
import { MovieCardComponent } from './movie-card/movie-card.component';
import { StarRatingComponent } from './star-rating/star-rating.component';

@NgModule({
  declarations: [CoverComponent, MovieCardComponent, StarRatingComponent],
  imports: [CommonModule, RouterModule, NgbRatingModule],
  exports: [CoverComponent, MovieCardComponent, StarRatingComponent],
})
export class FeatureModule {}
