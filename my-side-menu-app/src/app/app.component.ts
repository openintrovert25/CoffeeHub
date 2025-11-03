import { Component } from '@angular/core';
import {
  IonApp,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonMenuToggle,
  IonItem,
  IonIcon,
  IonLabel,
  IonButtons,
  IonMenuButton,
  IonRouterOutlet,
  IonItemDivider,
  IonSplitPane,
} from '@ionic/angular/standalone';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [
    IonApp, IonMenu, IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonMenuToggle, IonItem, IonIcon, IonLabel,
    IonButtons, IonMenuButton, IonRouterOutlet, IonItemDivider, IonSplitPane,
    RouterLink, RouterLinkActive,
  ],
})
export class AppComponent {}