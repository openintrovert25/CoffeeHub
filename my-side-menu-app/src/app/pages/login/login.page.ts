import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
})
export class LoginPage {
  email = '';
  password = '';

  constructor(private router: Router, private authService: AuthService) {}

  login() {
    console.log('Login clicked');
    const success = this.authService.login(this.email, this.password);

    if (success) {
      alert('✅ Login successful!');
      this.router.navigate(['/home']);
    } else {
      alert('❌ Invalid email or password.');
    }
  }

  goToSignup() {
    this.router.navigate(['/signup']);
  }
}
