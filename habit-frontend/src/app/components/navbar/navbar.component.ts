import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit, OnDestroy {
  constructor(private authService : AuthService, private router : Router) { }

  showProfile = false;
  isLoggedIn = false;
  user:any;
  sub :any;

  ngOnInit(): void { 
  
    this.sub = this.authService.user$.subscribe(user => {
      this.user = user;
      this.isLoggedIn = !!user;
      console.log("navbar user", this.user);
    });
    
  }

  toggleProfile() {
    this.showProfile = !this.showProfile;
  }

   // Method to determine which button to show
  getButtonLabel(): string {
    const currentRoute = this.router.url;
    if (currentRoute === '/login') {
      return 'Register';
    } else if (currentRoute === '/register') {
      return 'Login';
    }
    return ''; // No button if not on login or register page
  }

  logout() {
    this.authService.logout();
    this.isLoggedIn = false;
    this.router.navigate(['/login']);
  }

  ngOnDestroy(): void {
    if (this.sub) {
      this.sub.unsubscribe();
    }
  }
}

