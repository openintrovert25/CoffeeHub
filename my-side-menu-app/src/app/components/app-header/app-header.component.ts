import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonButton,
  IonIcon,
  AlertController,
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { addIcons } from 'ionicons';
import { logOutOutline } from 'ionicons/icons';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './app-header.component.html',
  styleUrls: ['./app-header.component.scss'],
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonMenuButton,
    IonButton,
    IonIcon,
  ],
})
export class AppHeaderComponent {
  constructor(
    private auth: AuthService,
    private router: Router,
    private alertController: AlertController
  ) {
    addIcons({ logOutOutline });
  }

      async confirmLogout() {
      const alert = await this.alertController.create({
        header: 'Log out?',
        message: 'Are you sure you want to log out?',
        cssClass: 'logout-alert', // 👈 Custom class
        buttons: [
          {
            text: 'Cancel',
            role: 'cancel',
            cssClass: 'cancel-btn', // 👈 Custom button class
          },
          {
            text: 'Logout',
            cssClass: 'logout-btn', // 👈 Custom button class
            handler: () => {
              this.auth.logout();
              this.router.navigate(['/login']);
            },
          },
        ],
      });

      await alert.present();
    }
}
