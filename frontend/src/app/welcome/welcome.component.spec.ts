import { TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { ProfileService } from '../services/profile.service';
import { WelcomeComponent } from './welcome.component';

describe('WelcomeComponent', () => {
  it('should save the name and open the movies', () => {
    localStorage.clear();
    TestBed.configureTestingModule({
      imports: [FormsModule, RouterTestingModule],
      declarations: [WelcomeComponent],
    });
    const navigate = spyOn(TestBed.inject(Router), 'navigate');
    const component = TestBed.createComponent(WelcomeComponent).componentInstance;

    component.name = 'Ada';
    component.start();

    expect(TestBed.inject(ProfileService).name).toBe('Ada');
    expect(navigate).toHaveBeenCalledWith(['/home']);
  });
});
