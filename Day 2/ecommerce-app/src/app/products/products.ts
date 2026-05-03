import { Component, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Productcard } from '../productcard/productcard';

@Component({
  selector: 'app-products',
  imports: [FormsModule, Productcard],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  // color: string = 'red';
  category = signal('all');

  products = signal([
    {
      id: 1,
      name: 'Smart Watch',
      price: 120,
      imageUrl:
        'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcStcPH8ckixcyFnaSdaAoG3yV4eHv176UboIprMxrRXicVfhAvyDgULRp3rvK8DnGjK_pk2LK31f358_N9ks74On6Bzd7CUYrR-rOsFanTB95F3JDuRehlgjLWZ5qtgK0hR8YsXkjk&usqp=CAc',
      inStock: true,
      category: 'sport',
      description: 'A smart watch with fitness tracking and notifications.',
      quantity: 10,
      rate: 4.5,
    },
    {
      id: 2,
      name: 'Classic Watch',
      price: 90,
      imageUrl:
        'https://smartkoshk.com/cdn/shop/files/Galaxy-Watch-7-44mm-Egypt-1.png?v=1764166071',
      inStock: false,
      category: 'classic',
      description: 'A classic watch with a leather strap and analog display.',
      quantity: 0,
      rate: 4.0,
    },
    {
      id: 3,
      name: 'Sport Watch',
      price: 150,
      imageUrl:
        'https://i5.walmartimages.com/seo/Clearance-1-7-Smart-Watch-Men-Women-Bluetooth-Call-Make-Calls-Text-Reply-AI-Control-Fitness-Tracker-Compatible-iOS-Android-IP67-Waterproof-3-Days-Use_968b4597-f28f-4227-8553-c1763422632c.bc4b5da0c7cc5f813d85c340eba3138c.jpeg',
      inStock: true,
      category: 'sport',
      description: 'A sport watch with GPS and heart rate monitoring.',
      quantity: 5,
      rate: 4.0,
    },
    {
      id: 4,
      name: 'Luxury Watch',
      price: 300,
      imageUrl:
        'https://eg.jumia.is/unsafe/fit-in/500x500/filters:fill(white)/product/86/1271431/1.jpg?4268',
      inStock: false,
      category: 'luxury',
      description: 'A luxury watch with a gold case and diamond accents.',
      quantity: 0,
      rate: 4.5,
    },
  ]);

  filteredProducts = computed(() => {
    const cat = this.category();
    const allProducts = this.products();
    if (cat === 'all') {
      return allProducts;
    }
    return allProducts.filter((p) => p.category === cat);
  });

  addToCart() {
    alert('Product added to cart!');
  }
}
