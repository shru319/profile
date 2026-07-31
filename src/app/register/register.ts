import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router,RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector:'app-register',
  standalone:true,
  imports:[CommonModule,FormsModule,RouterLink],
  templateUrl:'./register.html',
  styleUrls:['./register.css']
})

export class RegisterComponent{

  name: string='';
  email:string='';
  password:string='';

  constructor(
    private auth:AuthService,
    private router:Router
  ){}

  register() {

  if (!this.name || !this.email || !this.password) {
    alert("Please fill all fields");
    return;
  }

  // Name validation
  if (this.name.trim().length < 3) {
    alert("Name must contain at least 3 characters");
    return;
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(this.email)) {
    alert("Please enter a valid email address");
    return;
  }

  // Password validation
  if (this.password.length < 6) {
    alert("Password must be at least 6 characters");
    return;
  }

  this.auth.register({
    name: this.name,
    email: this.email,
    password: this.password
  });

  alert("Registration Successful");
  this.router.navigate(['/login']);
}}