import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class SignupPage {
  email = '';
  password = '';

  constructor(private router: Router, private authService: AuthService) {}

  signup() {
    console.log('Signup clicked');
    const success = this.authService.signup(this.email, this.password);
    if (success) {
      alert('✅ Account created successfully! You can now log in.');
      this.router.navigate(['/login']);
    } else {
      alert('⚠️ Email already exists. Please try another.');
    }
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
