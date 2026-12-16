import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProfileService } from '../services/profile.service';

@Component({
  selector: 'app-welcome',
  templateUrl: './welcome.component.html',
  styleUrls: ['./welcome.component.scss'],
})
export class WelcomeComponent {
  returning = this.profile.name !== null;
  name = this.profile.name ?? '';

  constructor(private profile: ProfileService, private router: Router) {}

  start() {
    this.profile.save(this.name);
    this.router.navigate(['/home']);
  }
}
