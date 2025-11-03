import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private usersKey = 'users';
  private sessionKey = 'currentUser';

  constructor(private router: Router) {}

  signup(user: any) {
    const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
    users.push(user);
    localStorage.setItem(this.usersKey, JSON.stringify(users));
  }

  login(email: string, password: string): boolean {
    const users = JSON.parse(localStorage.getItem(this.usersKey) || '[]');
    const user = users.find((u: any) => u.email === email && u.password === password);
    if (user) {
      localStorage.setItem(this.sessionKey, JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem(this.sessionKey);
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.sessionKey);
  }
}
