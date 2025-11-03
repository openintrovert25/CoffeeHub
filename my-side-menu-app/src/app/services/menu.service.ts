import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MenuService {
  private categories = [
  {
    id: 'espresso',
    name: 'Espresso-Based',
    description: 'Strong, rich, and bold espresso classics.',
    drinks: [
      { name: 'Espresso', img: 'assets/drinks/espresso.jpg', desc: 'Pure and intense shot of coffee.', price: 150 },
      { name: 'Americano', img: 'assets/drinks/americano.jpg', desc: 'Espresso with hot water for a smooth taste.', price: 180 },
      { name: 'Latte (Hot/Iced)', img: 'assets/drinks/latte.jpg', desc: 'Creamy milk with espresso base.', price: 230 },
      { name: 'Cappuccino (Hot/Iced)', img: 'assets/drinks/cappuccino.jpg', desc: 'Foamy delight with balanced flavor.', price: 210 },
      { name: 'Mocha (Hot/Iced)', img: 'assets/drinks/mocha.jpg', desc: 'Espresso and chocolate harmony.', price: 240 },
    ],
  },
  {
    id: 'brewed',
    name: 'Brewed & Cold Coffee',
    description: 'Smooth and refreshing coffee made by traditional methods.',
    drinks: [
      { name: 'Drip Coffee', img: 'assets/drinks/drip.jpg', desc: 'Classic slow-brewed perfection.', price: 180 },
      { name: 'Pour-Over Coffee', img: 'assets/drinks/pourover.jpg', desc: 'Clean and aromatic hand-poured coffee.', price: 210 },
      { name: 'French Press', img: 'assets/drinks/frenchpress.jpg', desc: 'Full-bodied and rich in flavor.', price: 230 },
      { name: 'Cold Brew', img: 'assets/drinks/coldbrew.jpg', desc: 'Smooth and less acidic, steeped for hours.', price: 250 },
      { name: 'Nitro Cold Brew', img: 'assets/drinks/nitro.jpg', desc: 'Infused with nitrogen for a creamy finish.', price: 280 },
    ],
  },
  {
    id: 'specialty',
    name: 'Specialty Lattes & Teas',
    description: 'Aromatic blends for comfort and creativity.',
    drinks: [
      { name: 'Matcha Latte', img: 'assets/drinks/matcha.jpg', desc: 'Earthy Japanese green tea with steamed milk.', price: 270 },
      { name: 'Chai Latte', img: 'assets/drinks/chai.jpg', desc: 'Spiced black tea blended with milk.', price: 240 },
      { name: 'Golden Milk Latte', img: 'assets/drinks/goldenmilk.jpg', desc: 'Turmeric-based latte with warm spices.', price: 250 },
      { name: 'Lavender Latte', img: 'assets/drinks/lavender.jpg', desc: 'Floral and soothing lavender-infused latte.', price: 260 },
      { name: 'Rose Latte', img: 'assets/drinks/rose.jpg', desc: 'Delicate rose aroma blended with espresso.', price: 270 },
    ],
  },
  {
    id: 'noncoffee',
    name: 'Blended & Non-Coffee Beverages',
    description: 'Cool and creamy beverages for every mood.',
    drinks: [
      { name: 'Frappe', img: 'assets/drinks/frappe.jpg', desc: 'Blended iced coffee topped with whipped cream.', price: 250 },
      { name: 'Iced Chocolate', img: 'assets/drinks/icedchoco.jpg', desc: 'Rich and sweet chocolate drink served cold.', price: 220 },
      { name: 'Iced Matcha Frappe', img: 'assets/drinks/matchafrappe.jpg', desc: 'Creamy matcha blended with ice.', price: 260 },
      { name: 'Fresh Lemonade', img: 'assets/drinks/lemonade.jpg', desc: 'Refreshing and tangy lemon drink.', price: 180 },
      { name: 'Berry Smoothie', img: 'assets/drinks/berrysmoothie.jpg', desc: 'Blend of fresh berries and yogurt.', price: 240 },
      { name: 'Mango Smoothie', img: 'assets/drinks/mangosmoothie.jpg', desc: 'Tropical mango smoothie with a creamy texture.', price: 230 },
      { name: 'Hot Chocolate', img: 'assets/drinks/hotchoco.jpg', desc: 'Classic chocolate comfort drink, rich and warm.', price: 210 },
    ],
  },
];


   getCategories() {
    return this.categories;
  }

  getFeaturedDrinks(limit: number = 5) {
    return this.categories.flatMap((c: any) => c.drinks).slice(0, limit);
  }
}
