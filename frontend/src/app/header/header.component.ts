import { Component } from '@angular/core';
import { ProfileService } from '../services/profile.service';
import { WatchlistService } from '../services/watchlist.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
})
export class HeaderComponent {
  constructor(
    public profile: ProfileService,
    public watchlist: WatchlistService
  ) {}
}
