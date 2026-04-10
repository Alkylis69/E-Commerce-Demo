import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { Subscription } from 'rxjs';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy {

  categories: string[] = [];
  cartItemCount: number = 0;
  isCategoriesOpen: boolean = false;
  isMobileMenuOpen: boolean = false;
  isHomePage: boolean = false;

  private cartSubscription!: Subscription;
  private routerSubscription!: Subscription;

  constructor(
    private productService: ProductService,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.categories = this.productService.getCategories();
    this.cartSubscription = this.cartService.cart$.subscribe(items => {
      this.cartItemCount = this.cartService.getCartItemCount();
    });

    // Track current route to disable categories on home page
    this.isHomePage = this.router.url === '/';
    this.routerSubscription = this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event) => {
      this.isHomePage = (event as NavigationEnd).url === '/';
      this.isCategoriesOpen = false;
    });
  }

  ngOnDestroy(): void {
    if (this.cartSubscription) {
      this.cartSubscription.unsubscribe();
    }
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  toggleCategories(): void {
    this.isCategoriesOpen = !this.isCategoriesOpen;
  }

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }

  navigateToCategory(category: string): void {
    this.isCategoriesOpen = false;
    this.isMobileMenuOpen = false;
    this.router.navigate(['/catalogue', category]);
  }

  navigateToHome(): void {
    this.isMobileMenuOpen = false;
    this.router.navigate(['/']);
  }

  navigateToCart(): void {
    this.isMobileMenuOpen = false;
    this.router.navigate(['/cart']);
  }
}
