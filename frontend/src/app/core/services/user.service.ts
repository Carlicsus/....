import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { User } from '../interfaces/user';
import { API_URL } from '../constants/apiURL';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  
  private http = inject(HttpClient);

  public signIn(user:User):Observable<any>{
    const url : string = `${API_URL}api/users/`
    return this.http.post(url,user)
  }

  public login(user:User):Observable<string>{
    const url : string = `${API_URL}api/users/login`
    return this.http.post<string>(url,user)
  }
}
