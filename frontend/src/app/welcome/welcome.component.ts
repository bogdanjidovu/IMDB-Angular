import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ThemeToggleComponent } from '../feature/theme-toggle/theme-toggle.component';
import { ProfileService } from '../services/profile.service';

@Component({
  selector: 'app-welcome',
  imports: [FormsModule, ThemeToggleComponent],
  templateUrl: './welcome.component.html',
  styleUrl: './welcome.component.scss',
})
export class WelcomeComponent {
  private readonly profile = inject(ProfileService);
  private readonly router = inject(Router);

  protected readonly returning = this.profile.name() !== null;
  readonly name = signal(this.profile.name() ?? '');

  start() {
    this.profile.save(this.name());
    this.router.navigate(['/home']);
  }
}
