import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ProfileService } from '../services/profile.service';
import { WelcomeComponent } from './welcome.component';

describe('WelcomeComponent', () => {
  it('should save the name and open the movies', () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([])] });
    const navigate = spyOn(TestBed.inject(Router), 'navigate');
    const component =
      TestBed.createComponent(WelcomeComponent).componentInstance;

    component.name.set('Ada');
    component.start();

    expect(TestBed.inject(ProfileService).name()).toBe('Ada');
    expect(navigate).toHaveBeenCalledWith(['/home']);
  });
});
