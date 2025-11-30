import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls : ['../auth.component.css']
})
export class LoginComponent {
  errorMessage = ""
  constructor(private auth: AuthService, private router: Router) {}

  submit(data: any) {
    this.auth.login(data).subscribe( {
      next:()=>{ 
        this.auth.getUser().subscribe(()=>{
          this.router.navigate(['/habits'])
        });
        },
      error:(errMsg:any)=>{
        console.log("error in login", errMsg)
        this.errorMessage= errMsg;
      }
    });
  }
}
