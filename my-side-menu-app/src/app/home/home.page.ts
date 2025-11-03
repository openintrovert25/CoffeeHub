import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import {
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonList,
  IonItem,
  IonLabel,
  ToastController,
} from '@ionic/angular/standalone';
import { CartService } from '../services/cart.service';
import { MenuService } from '../services/menu.service';
import { AppHeaderComponent } from '../components/app-header/app-header.component';

// Define Drink interface for type safety
interface Drink {
  name: string;
  img: string;
  desc: string;
  price: number;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [
    RouterModule, 
    CommonModule,
    AppHeaderComponent,
    IonContent,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonButtons,
    IonMenuButton,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent,
    IonButton,
    IonList,
    IonItem,
    IonLabel,
  ],
})
export class HomePage {
  drinks: Drink[] = [];
  locations = [
    { name: 'Downtown', address: '123 Brew St, City Center' },
    { name: 'Riverside', address: '45 Bean Ave, Riverside' },
  ];

  constructor(
    private cartService: CartService,
    private toastCtrl: ToastController,
    private menuService: MenuService
  ) {}

  ngOnInit() {
    // Load featured drinks from MenuService
    this.drinks = this.menuService.getFeaturedDrinks(5);
    console.log('Featured Drinks:', this.drinks);
  }

  async addToCart(drink: Drink) {
    this.cartService.addToCart(drink);

    const toast = await this.toastCtrl.create({
      message: `${drink.name} added to cart ☕`,
      duration: 1500,
      position: 'bottom',
      color: 'success',
    });

    await toast.present();
  }
}
