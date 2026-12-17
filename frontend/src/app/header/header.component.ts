import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeToggleComponent } from '../feature/theme-toggle/theme-toggle.component';
import { ProfileService } from '../services/profile.service';
import { WatchlistService } from '../services/watchlist.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, ThemeToggleComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent {
  protected readonly profile = inject(ProfileService);
  protected readonly watchlist = inject(WatchlistService);
}
