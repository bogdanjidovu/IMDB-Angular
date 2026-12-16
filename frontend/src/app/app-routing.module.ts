import { inject, NgModule } from '@angular/core';
import { Router, RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { MovieComponent } from './movie/movie.component';
import { ProfileService } from './services/profile.service';
import { WatchlistComponent } from './watchlist/watchlist.component';
import { WelcomeComponent } from './welcome/welcome.component';

/** Returning visitors go straight to the movies. */
const skipWelcome = () =>
  inject(ProfileService).name === null || inject(Router).parseUrl('/home');

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'Movie Rater',
    component: WelcomeComponent,
    canActivate: [skipWelcome],
  },
  { path: 'welcome', title: 'Movie Rater', component: WelcomeComponent },
  { path: 'home', title: 'Movies · Movie Rater', component: HomeComponent },
  {
    path: 'watchlist',
    title: 'Watchlist · Movie Rater',
    component: WatchlistComponent,
  },
  { path: 'movie/:id', component: MovieComponent },
  { path: '**', redirectTo: 'home' },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
