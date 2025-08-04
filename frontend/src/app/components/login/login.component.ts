import { Component , inject} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { RouterModule,Router } from '@angular/router';
import { User } from '../../core/interfaces/user';
import { UserService } from '../../core/services/user.service';
import { HttpErrorResponse } from '@angular/common/http';
import { SpinnerComponent } from '../../shared/spinner/spinner.component';
import { CommonModule } from '@angular/common';
import { ErrorService } from '../../core/services/error.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, FormsModule,SpinnerComponent,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  username:string = '';
  password:string = '';
  loading:boolean = false;
  private _userService = inject(UserService);
  private _errorService = inject(ErrorService);
  constructor(private toastr: ToastrService,private router:Router) {}

  login(){
    //Validamos que el usuario ingrese datos
    if(this.username==''||this.password==''){
      this.toastr.error('Todos los campos son obligatorios', 'Error');
      return;
    }

    //Creamos el body
    const user:User={
      username:this.username,
      password:this.password
    }

    this.loading=true;
    this._userService.login(user).subscribe({
      next:(token)=>{
        localStorage.setItem('token',token);
        this.router.navigate(['/dashboard']);
      },
      error:(e:HttpErrorResponse)=>{
        this._errorService.msjError(e);
        this.loading=false;
      }
    })
  }

}
