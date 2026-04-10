import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  categories: { name: string; image: string; }[] = [];

  constructor(
    private productService: ProductService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.categories = this.productService.getCategories().map(name => ({
      name,
      image: this.productService.getCategoryImage(name),
    }));
  }

  navigateToCategory(category: string): void {
    this.router.navigate(['/catalogue', category]);
  }
}
