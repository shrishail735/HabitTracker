import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls : ['../auth.component.css']
})
export class RegisterComponent {
  errorMessage=""
  constructor(private auth: AuthService, private router: Router) {}

  submit(data: any) {
    this.auth.register(data).subscribe( {
      next:()=>{
        this.auth.getUser().subscribe(()=>{
          this.router.navigate(['/habits'])
        })
      },
      error: (errMsg)=>{
        this.errorMessage = errMsg;
      }
    });
  }
}
