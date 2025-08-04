import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { User } from '../../core/interfaces/user';
import { UserService } from '../../core/services/user.service';
import { SpinnerComponent } from '../../shared/spinner/spinner.component';
import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorService } from '../../core/services/error.service';

@Component({
  selector: 'app-sign-in',
  standalone: true,
  imports: [RouterModule, FormsModule,SpinnerComponent,CommonModule],
  templateUrl: './sign-in.component.html',
  styleUrl: './sign-in.component.scss'
})
export class SignInComponent implements OnInit {

  username : string = '';
  password : string = '';
  confirmPassword : string = '';
  loading : boolean = false;
  private _userService = inject(UserService);
  private _errorService = inject(ErrorService);
  constructor(private toastr: ToastrService,private router:Router) {}

  ngOnInit(): void {
    
  }

  addUser(){
    //Validamos que el usuario ingrese valores 
    if(this.username==''||this.password==''||this.confirmPassword==''){
      this.toastr.error('Todos los campos son obligatorios', 'Error');
      return;
    }
    
    //Validamos que las password sean iguales
    if(this.password!=this.confirmPassword){
      this.toastr.error('Las password ingresadas son distintas', 'Error');
      return;
    }

    //Creamos el objeto
    const user:User={
      username:this.username,
      password:this.password
    }

    this.loading=true;

    this._userService.signIn(user).subscribe({
      next: (v) => {
        this.loading=false;
        this.toastr.success(`El usuario ${this.username} fue registrado con exito`,"Usuario registrado");
        this.router.navigate(['/login']);
      },
      error: (e:HttpErrorResponse) => {
        this.loading = false;
        this._errorService.msjError(e);
      }
    });
  }

}
