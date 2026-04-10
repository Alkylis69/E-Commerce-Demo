import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private categories: string[] = [
    'Furniture',
    'Hand Bag',
    'Books',
    'Tech',
    'Sneakers',
    'Travel'
  ];

  private products: Product[] = [
    // ===== FURNITURE (12 products) =====
    { id: 1, name: 'Modern Sofa', price: 499.99, description: 'Comfortable 3-seater modern sofa', image: 'assets/furniture/sofa.jpg', category: 'Furniture', rating: 4.5, reviewCount: 120, stock: 8 },
    { id: 2, name: 'Wooden Dining Table', price: 349.99, description: 'Solid oak dining table for 6', image: 'assets/furniture/dining-table.jpg', category: 'Furniture', rating: 4.3, reviewCount: 85, stock: 5 },
    { id: 3, name: 'Office Chair', price: 189.99, description: 'Ergonomic office chair with lumbar support', image: 'assets/furniture/office-chair.jpg', category: 'Furniture', rating: 4.7, reviewCount: 230, stock: 15 },
    { id: 4, name: 'Bookshelf', price: 129.99, description: '5-tier wooden bookshelf', image: 'assets/furniture/bookshelf.jpg', category: 'Furniture', rating: 4.2, reviewCount: 64, stock: 10 },
    { id: 5, name: 'Bedside Table', price: 79.99, description: 'Compact nightstand with drawer', image: 'assets/furniture/bedside-table.jpg', category: 'Furniture', rating: 4.0, reviewCount: 42, stock: 20 },
    { id: 6, name: 'Floor Lamp', price: 59.99, description: 'Adjustable floor lamp with warm light', image: 'assets/furniture/floor-lamp.jpg', category: 'Furniture', rating: 4.6, reviewCount: 98, stock: 12 },
    { id: 7, name: 'TV Stand', price: 219.99, description: 'Modern TV stand with storage', image: 'assets/furniture/tv-stand.jpg', category: 'Furniture', rating: 4.4, reviewCount: 76, stock: 7 },
    { id: 8, name: 'Coffee Table', price: 149.99, description: 'Glass top coffee table', image: 'assets/furniture/coffee-table.jpg', category: 'Furniture', rating: 4.1, reviewCount: 53, stock: 9 },
    { id: 9, name: 'Wardrobe', price: 599.99, description: 'Spacious 3-door wardrobe', image: 'assets/furniture/wardrobe.jpg', category: 'Furniture', rating: 4.5, reviewCount: 110, stock: 4 },
    { id: 10, name: 'Recliner Chair', price: 399.99, description: 'Leather recliner with footrest', image: 'assets/furniture/recliner.jpg', category: 'Furniture', rating: 4.8, reviewCount: 156, stock: 6 },
    { id: 11, name: 'Shoe Rack', price: 49.99, description: 'Bamboo shoe rack organizer', image: 'assets/furniture/shoe-rack.jpg', category: 'Furniture', rating: 4.0, reviewCount: 38, stock: 25 },
    { id: 12, name: 'Wall Mirror', price: 89.99, description: 'Decorative wall mirror with frame', image: 'assets/furniture/wall-mirror.jpg', category: 'Furniture', rating: 4.3, reviewCount: 71, stock: 14 },

    // ===== HAND BAG (12 products) =====
    { id: 13, name: 'Leather Tote Bag', price: 129.99, description: 'Genuine leather tote bag', image: 'assets/handbag/leather-tote.jpg', category: 'Hand Bag', rating: 4.6, reviewCount: 205, color: 'Brown', stock: 15 },
    { id: 14, name: 'Canvas Crossbody', price: 49.99, description: 'Casual canvas crossbody bag', image: 'assets/handbag/canvas-crossbody.jpg', category: 'Hand Bag', rating: 4.2, reviewCount: 130, color: 'Beige', stock: 22 },
    { id: 15, name: 'Designer Clutch', price: 89.99, description: 'Elegant evening clutch purse', image: 'assets/handbag/designer-clutch.jpg', category: 'Hand Bag', rating: 4.4, reviewCount: 87, color: 'Black', stock: 10 },
    { id: 16, name: 'Backpack Purse', price: 69.99, description: 'Convertible backpack purse', image: 'assets/handbag/backpack-purse.jpg', category: 'Hand Bag', rating: 4.5, reviewCount: 163, color: 'Navy', stock: 18 },
    { id: 17, name: 'Straw Beach Bag', price: 39.99, description: 'Woven straw beach tote', image: 'assets/handbag/straw-beach.jpg', category: 'Hand Bag', rating: 4.1, reviewCount: 56, color: 'Natural', stock: 20 },
    { id: 18, name: 'Satchel Bag', price: 109.99, description: 'Vintage style satchel bag', image: 'assets/handbag/satchel.jpg', category: 'Hand Bag', rating: 4.3, reviewCount: 94, color: 'Tan', stock: 8 },
    { id: 19, name: 'Hobo Bag', price: 79.99, description: 'Slouchy hobo shoulder bag', image: 'assets/handbag/hobo-bag.jpg', category: 'Hand Bag', rating: 4.0, reviewCount: 72, color: 'Red', stock: 12 },
    { id: 20, name: 'Wallet Crossbody', price: 34.99, description: 'Compact wallet crossbody bag', image: 'assets/handbag/wallet-crossbody.jpg', category: 'Hand Bag', rating: 4.2, reviewCount: 48, color: 'Pink', stock: 30 },
    { id: 21, name: 'Bucket Bag', price: 94.99, description: 'Drawstring bucket bag', image: 'assets/handbag/bucket-bag.jpg', category: 'Hand Bag', rating: 4.6, reviewCount: 115, color: 'Olive', stock: 9 },
    { id: 22, name: 'Messenger Bag', price: 64.99, description: 'Leather messenger bag', image: 'assets/handbag/messenger.jpg', category: 'Hand Bag', rating: 4.4, reviewCount: 82, color: 'Dark Brown', stock: 11 },
    { id: 23, name: 'Mini Shoulder Bag', price: 44.99, description: 'Small quilted shoulder bag', image: 'assets/handbag/mini-shoulder.jpg', category: 'Hand Bag', rating: 4.5, reviewCount: 139, color: 'White', stock: 16 },
    { id: 24, name: 'Travel Duffel', price: 149.99, description: 'Weekender travel duffel bag', image: 'assets/handbag/travel-duffel.jpg', category: 'Hand Bag', rating: 4.7, reviewCount: 178, color: 'Grey', stock: 7 },

    // ===== BOOKS (12 products) =====
    { id: 25, name: 'The Great Gatsby', price: 12.99, description: 'Classic novel by F. Scott Fitzgerald', image: 'assets/books/great-gatsby.jpg', category: 'Books', rating: 4.7, reviewCount: 1520, stock: 50 },
    { id: 26, name: 'Atomic Habits', price: 16.99, description: 'Build good habits, break bad ones', image: 'assets/books/atomic-habits.jpg', category: 'Books', rating: 4.8, reviewCount: 2340, stock: 35 },
    { id: 27, name: 'Sapiens', price: 18.99, description: 'A brief history of humankind', image: 'assets/books/sapiens.jpg', category: 'Books', rating: 4.6, reviewCount: 1890, stock: 28 },
    { id: 28, name: 'The Alchemist', price: 11.99, description: 'A fable about following your dream', image: 'assets/books/alchemist.jpg', category: 'Books', rating: 4.5, reviewCount: 2100, stock: 40 },
    { id: 29, name: 'Rich Dad Poor Dad', price: 14.99, description: 'Financial literacy and investing', image: 'assets/books/rich-dad.jpg', category: 'Books', rating: 4.4, reviewCount: 1760, stock: 32 },
    { id: 30, name: 'Think and Grow Rich', price: 10.99, description: 'Timeless principles of success', image: 'assets/books/think-grow-rich.jpg', category: 'Books', rating: 4.3, reviewCount: 980, stock: 45 },
    { id: 31, name: 'The Art of War', price: 9.99, description: 'Ancient strategy and wisdom', image: 'assets/books/art-of-war.jpg', category: 'Books', rating: 4.5, reviewCount: 1340, stock: 38 },
    { id: 32, name: 'Deep Work', price: 15.99, description: 'Rules for focused success', image: 'assets/books/deep-work.jpg', category: 'Books', rating: 4.6, reviewCount: 870, stock: 20 },
    { id: 33, name: '1984', price: 13.99, description: 'Dystopian novel by George Orwell', image: 'assets/books/1984.jpg', category: 'Books', rating: 4.7, reviewCount: 2560, stock: 42 },
    { id: 34, name: 'The Lean Startup', price: 17.99, description: 'How to build a successful startup', image: 'assets/books/lean-startup.jpg', category: 'Books', rating: 4.4, reviewCount: 1120, stock: 18 },
    { id: 35, name: 'Ikigai', price: 12.99, description: 'Japanese secret to a long happy life', image: 'assets/books/ikigai.jpg', category: 'Books', rating: 4.5, reviewCount: 1450, stock: 30 },
    { id: 36, name: 'The Psychology of Money', price: 15.99, description: 'Timeless lessons on wealth', image: 'assets/books/psychology-money.jpg', category: 'Books', rating: 4.7, reviewCount: 1980, stock: 25 },

    // ===== TECH (12 products) =====
    { id: 37, name: 'Wireless Earbuds, IPX8', price: 89.99, description: 'Organic Cotton, fairtrade certified', image: 'assets/tech/wireless-earbuds.jpg', category: 'Tech', rating: 4.3, reviewCount: 725, color: 'Black', stock: 18 },
    { id: 38, name: 'AirPods Max', price: 549.00, description: 'A perfect balance of high-fidelity audio', image: 'assets/tech/airpods-max.jpg', category: 'Tech', rating: 4.8, reviewCount: 1240, color: 'Pink', stock: 12 },
    { id: 39, name: 'Bose BT Earphones', price: 289.00, description: 'Tube with air purifier, stainless version, black', image: 'assets/tech/bose-earphones.jpg', category: 'Tech', rating: 4.6, reviewCount: 890, color: 'Black', stock: 10 },
    { id: 40, name: 'VIVEFOX Headphones', price: 39.99, description: 'Wired Stereo Headsets With Mic', image: 'assets/tech/vivefox-headphones.jpg', category: 'Tech', rating: 4.0, reviewCount: 340, color: 'Red', stock: 25 },
    { id: 41, name: 'JBL TUNE 600BTNC', price: 59.99, description: 'Premium Bone Conduction Open Ear Bluetooth', image: 'assets/tech/jbl-tune.jpg', category: 'Tech', rating: 4.4, reviewCount: 560, color: 'Black', stock: 14 },
    { id: 42, name: 'TAGRY Bluetooth', price: 109.99, description: 'DIN, 8 mm EMU, 8 GB', image: 'assets/tech/tagry-bluetooth.jpg', category: 'Tech', rating: 4.5, reviewCount: 430, color: 'Black', stock: 20 },
    { id: 43, name: 'Monster MNFLEX', price: 89.00, description: 'Flex Active Noise Cancelling Bluetooth', image: 'assets/tech/monster-mnflex.jpg', category: 'Tech', rating: 4.2, reviewCount: 310, color: 'Black', stock: 16 },
    { id: 44, name: 'Mpow CH6', price: 569.99, description: 'Kids Headphones', image: 'assets/tech/mpow-ch6.jpg', category: 'Tech', rating: 4.6, reviewCount: 275, color: 'Blue', stock: 22 },
    { id: 45, name: 'Smart Watch Pro', price: 199.99, description: 'Fitness tracker with heart rate monitor', image: 'assets/tech/smart-watch.jpg', category: 'Tech', rating: 4.5, reviewCount: 680, color: 'Silver', stock: 10 },
    { id: 46, name: 'Portable Speaker', price: 79.99, description: 'Waterproof Bluetooth portable speaker', image: 'assets/tech/portable-speaker.jpg', category: 'Tech', rating: 4.3, reviewCount: 520, color: 'Red', stock: 30 },
    { id: 47, name: 'Wireless Charger', price: 29.99, description: 'Fast charging wireless pad', image: 'assets/tech/wireless-charger.jpg', category: 'Tech', rating: 4.1, reviewCount: 410, stock: 35 },
    { id: 48, name: 'USB-C Hub', price: 44.99, description: '7-in-1 USB-C multiport adapter', image: 'assets/tech/usb-hub.jpg', category: 'Tech', rating: 4.4, reviewCount: 390, stock: 28 },

    // ===== SNEAKERS (12 products) =====
    { id: 49, name: 'Air Max 90', price: 129.99, description: 'Classic Nike Air Max 90 sneakers', image: 'assets/sneakers/air-max-90.jpg', category: 'Sneakers', rating: 4.7, reviewCount: 1890, color: 'White', stock: 12 },
    { id: 50, name: 'Ultra Boost', price: 179.99, description: 'Adidas Ultra Boost running shoes', image: 'assets/sneakers/ultra-boost.jpg', category: 'Sneakers', rating: 4.8, reviewCount: 2140, color: 'Black', stock: 8 },
    { id: 51, name: 'Chuck Taylor', price: 59.99, description: 'Converse All Star high-top', image: 'assets/sneakers/chuck-taylor.jpg', category: 'Sneakers', rating: 4.5, reviewCount: 3200, color: 'Red', stock: 20 },
    { id: 52, name: 'Old Skool', price: 69.99, description: 'Vans classic skate shoe', image: 'assets/sneakers/old-skool.jpg', category: 'Sneakers', rating: 4.4, reviewCount: 1560, color: 'Black/White', stock: 18 },
    { id: 53, name: 'Stan Smith', price: 89.99, description: 'Adidas Stan Smith clean look', image: 'assets/sneakers/stan-smith.jpg', category: 'Sneakers', rating: 4.6, reviewCount: 1780, color: 'White/Green', stock: 14 },
    { id: 54, name: 'New Balance 574', price: 99.99, description: 'Classic New Balance lifestyle shoe', image: 'assets/sneakers/nb-574.jpg', category: 'Sneakers', rating: 4.3, reviewCount: 940, color: 'Grey', stock: 10 },
    { id: 55, name: 'Air Jordan 1', price: 169.99, description: 'Iconic high-top basketball shoe', image: 'assets/sneakers/jordan-1.jpg', category: 'Sneakers', rating: 4.9, reviewCount: 2800, color: 'Red/Black', stock: 5 },
    { id: 56, name: 'Puma RS-X', price: 109.99, description: 'Retro-inspired running sneaker', image: 'assets/sneakers/puma-rsx.jpg', category: 'Sneakers', rating: 4.2, reviewCount: 620, color: 'Multi', stock: 16 },
    { id: 57, name: 'Reebok Classic', price: 74.99, description: 'Timeless leather sneaker', image: 'assets/sneakers/reebok-classic.jpg', category: 'Sneakers', rating: 4.3, reviewCount: 1100, color: 'White', stock: 22 },
    { id: 58, name: 'Nike Dunk Low', price: 119.99, description: 'Retro basketball-inspired sneaker', image: 'assets/sneakers/dunk-low.jpg', category: 'Sneakers', rating: 4.7, reviewCount: 1950, color: 'Panda', stock: 6 },
    { id: 59, name: 'ASICS Gel-Lyte', price: 109.99, description: 'Comfortable gel cushioned sneaker', image: 'assets/sneakers/gel-lyte.jpg', category: 'Sneakers', rating: 4.4, reviewCount: 730, color: 'Navy', stock: 13 },
    { id: 60, name: 'Fila Disruptor', price: 64.99, description: 'Chunky platform sneaker', image: 'assets/sneakers/fila-disruptor.jpg', category: 'Sneakers', rating: 4.1, reviewCount: 580, color: 'White', stock: 19 },

    // ===== TRAVEL (10 products) =====
    { id: 61, name: 'Carry-On Suitcase', price: 149.99, description: 'Hardshell spinner carry-on luggage', image: 'assets/travel/carry-on.jpg', category: 'Travel', rating: 4.6, reviewCount: 890, color: 'Blue', stock: 15 },
    { id: 62, name: 'Travel Backpack', price: 79.99, description: '40L expandable travel backpack', image: 'assets/travel/travel-backpack.jpg', category: 'Travel', rating: 4.5, reviewCount: 1240, color: 'Grey', stock: 20 },
    { id: 63, name: 'Packing Cubes Set', price: 24.99, description: '6-piece packing organizer set', image: 'assets/travel/packing-cubes.jpg', category: 'Travel', rating: 4.7, reviewCount: 2100, stock: 40 },
    { id: 64, name: 'Neck Pillow', price: 19.99, description: 'Memory foam travel neck pillow', image: 'assets/travel/neck-pillow.jpg', category: 'Travel', rating: 4.3, reviewCount: 760, color: 'Grey', stock: 35 },
    { id: 65, name: 'Toiletry Bag', price: 29.99, description: 'Hanging toiletry bag organizer', image: 'assets/travel/toiletry-bag.jpg', category: 'Travel', rating: 4.4, reviewCount: 530, color: 'Black', stock: 25 },
    { id: 66, name: 'Luggage Scale', price: 12.99, description: 'Digital portable luggage scale', image: 'assets/travel/luggage-scale.jpg', category: 'Travel', rating: 4.2, reviewCount: 410, stock: 45 },
    { id: 67, name: 'Checked Luggage', price: 199.99, description: '28-inch expandable checked suitcase', image: 'assets/travel/checked-luggage.jpg', category: 'Travel', rating: 4.5, reviewCount: 680, color: 'Red', stock: 10 },
    { id: 68, name: 'Travel Adapter', price: 18.99, description: 'Universal travel power adapter', image: 'assets/travel/travel-adapter.jpg', category: 'Travel', rating: 4.6, reviewCount: 1560, stock: 50 },
    { id: 69, name: 'Compression Socks', price: 15.99, description: 'Anti-fatigue flight compression socks', image: 'assets/travel/compression-socks.jpg', category: 'Travel', rating: 4.1, reviewCount: 320, stock: 30 },
    { id: 70, name: 'Travel Wallet', price: 34.99, description: 'RFID blocking passport travel wallet', image: 'assets/travel/travel-wallet.jpg', category: 'Travel', rating: 4.4, reviewCount: 470, color: 'Brown', stock: 18 }
  ];

  getCategories(): string[] {
    return this.categories;
  }

  getProductsByCategory(category: string): Product[] {
    return this.products.filter(p => p.category === category);
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getAllProducts(): Product[] {
    return this.products;
  }

  getCategoryImage(category: string): string {
    const categoryImages: { [key: string]: string } = {
      'Furniture': '../assets/categories/furniture.jpg',
      'Hand Bag': '../assets/categories/handbag.jpg',
      'Books': '../assets/categories/books.jpg',
      'Tech': '../assets/categories/tech.jpg',
      'Sneakers': '../assets/categories/sneakers.jpg',
      'Travel': '../assets/categories/travel.jpg'
    };
    return categoryImages[category] || '';
  }
}
