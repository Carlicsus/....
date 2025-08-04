import { Component, OnInit, inject } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/interfaces/product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [NavbarComponent,CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent implements OnInit{
  listProduct:Product[]=[];

  private _productService = inject(ProductService);

  ngOnInit(): void {
      this.getProducts();
  }

  getProducts(){
    this._productService.getProducts().subscribe(data=>{
      this.listProduct=data;
      console.log(this.listProduct);
    })
  }

}
