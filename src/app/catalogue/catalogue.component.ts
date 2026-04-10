import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';
import { CartService } from '../services/cart.service';

@Component({
  selector: 'app-catalogue',
  templateUrl: './catalogue.component.html',
  styleUrls: ['./catalogue.component.css']
})
export class CatalogueComponent implements OnInit {

  products: Product[] = [];
  filteredProducts: Product[] = [];
  category: string = '';
  searchQuery: string = '';
  sortOption: string = 'default';

  // Banner data mapped per category
  bannerData: { [key: string]: { title: string; subtitle: string; image: string } } = {
    'Furniture': { title: 'Grab Upto 40% Off On', subtitle: 'Selected Furniture', image: 'assets/banners/furniture-banner.jpg' },
    'Hand Bag': { title: 'Grab Upto 30% Off On', subtitle: 'Selected Hand Bags', image: 'assets/banners/handbag-banner.jpg' },
    'Books': { title: 'Grab Upto 25% Off On', subtitle: 'Selected Books', image: 'assets/banners/books-banner.jpg' },
    'Tech': { title: 'Grab Upto 50% Off On', subtitle: 'Selected Headphone', image: 'assets/banners/tech-banner.jpg' },
    'Sneakers': { title: 'Grab Upto 35% Off On', subtitle: 'Selected Sneakers', image: 'assets/banners/sneakers-banner.jpg' },
    'Travel': { title: 'Grab Upto 45% Off On', subtitle: 'Selected Travel Gear', image: 'assets/banners/travel-banner.jpg' }
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.category = params['category'] || '';
      this.loadProducts();
    });
  }

  loadProducts(): void {
    if (this.category) {
      this.products = this.productService.getProductsByCategory(this.category);
    } else {
      this.products = this.productService.getAllProducts();
    }
    this.applyFilters();
  }

  applyFilters(): void {
    let result = [...this.products];

    // Search filter
    if (this.searchQuery.trim()) {
      const query = this.searchQuery.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }

    // Sort
    switch (this.sortOption) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }

    this.filteredProducts = result;
  }

  onSearchChange(): void {
    this.applyFilters();
  }

  onSortChange(): void {
    this.applyFilters();
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
  }

  navigateToProduct(productId: number): void {
    this.router.navigate(['/product', productId]);
  }

  getBannerTitle(): string {
    return this.bannerData[this.category]?.title || 'Grab Upto 50% Off On';
  }

  getBannerSubtitle(): string {
    return this.bannerData[this.category]?.subtitle || 'Selected Items';
  }

  getBannerImage(): string {
    return this.bannerData[this.category]?.image || 'assets/banners/default-banner.jpg';
  }

  getSectionTitle(): string {
    return this.category ? `${this.category} For You!` : 'All Products';
  }

  getStars(rating: number): string[] {
    const stars: string[] = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 0; i < fullStars; i++) {
      stars.push('full');
    }
    if (hasHalf) {
      stars.push('half');
    }
    while (stars.length < 5) {
      stars.push('empty');
    }
    return stars;
  }
}
