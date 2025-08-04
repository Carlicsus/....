import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject} from '@angular/core';
import { ToastrService } from 'ngx-toastr';


@Injectable({
  providedIn: 'root'
})
export class ErrorService {

  private toastr = inject(ToastrService);

  public msjError(e:HttpErrorResponse){
    if(e.error.msg){
      this.toastr.error(e.error.msg,"Error");
    }else{
      this.toastr.error("Upss Ocurrio un error, comuniquese con el administrador","Error");
    }
  }
}
