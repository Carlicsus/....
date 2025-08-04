import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../constants/apiURL';
import { Product } from '../interfaces/product';
import { User } from '../interfaces/user';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  private http = inject(HttpClient);

  public getProducts():Observable<Product[]>{
    const url : string = `${API_URL}api/products`;
    // const token = localStorage.getItem('token');
    // const headers = new HttpHeaders().set('Authorization',`Bearer ${token}`); 
    // return this.http.get<Product[]>(url,{headers:headers});
    return this.http.get<Product[]>(url);
  }
}
