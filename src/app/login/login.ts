import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router,RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({

selector:'app-login',
standalone:true,
imports:[CommonModule,FormsModule,RouterLink],
templateUrl:'./login.html',
styleUrls:['./login.css']

})

export class LoginComponent{

email='';
password='';

constructor(

private auth:AuthService,
private router:Router

){}

login() {

  if (!this.email || !this.password) {
    alert("Please fill all fields");
    return;
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(this.email)) {
    alert("Please enter a valid email address");
    return;
  }
  if (this.password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  const success = this.auth.login(this.email, this.password);

  if (success) {
    this.router.navigate(['/home']);
  } else {
    alert("Invalid email or password");
  }
}}