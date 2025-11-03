import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { AppHeaderComponent } from '../../components/app-header/app-header.component';
@Component({
  selector: 'app-notes',
  standalone: true,
  imports: [IonicModule,AppHeaderComponent, CommonModule],
  templateUrl: './notes.page.html',
})
export class NotesPage {}
