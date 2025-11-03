import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { AppHeaderComponent } from '../../components/app-header/app-header.component';
@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [IonicModule,AppHeaderComponent, CommonModule],
  templateUrl: './profile.page.html',
})
export class ProfilePage {}
