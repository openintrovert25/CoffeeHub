import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { AppHeaderComponent } from '../../components/app-header/app-header.component';
@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.page.html',   // ✅ matches file name
  styleUrls: ['./tasks.page.scss'],   // ✅ matches file name
  standalone: true,
  imports: [IonicModule,AppHeaderComponent, CommonModule],
})
export class TasksPage {}
