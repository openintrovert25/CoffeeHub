import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartKey = 'cart';

  getCart() {
    return JSON.parse(localStorage.getItem(this.cartKey) || '[]');
  }

  addToCart(product: any) {
    const cart = this.getCart();
    const existing = cart.find((item: any) => item.id === product.id);
    if (existing) existing.quantity++;
    else cart.push({ ...product, quantity: 1 });
    localStorage.setItem(this.cartKey, JSON.stringify(cart));
  }

  removeFromCart(id: number) {
    let cart = this.getCart();
    cart = cart.filter((item: any) => item.id !== id);
    localStorage.setItem(this.cartKey, JSON.stringify(cart));
  }

  clearCart() {
    localStorage.removeItem(this.cartKey);
  }
}
  