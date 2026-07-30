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

  register(){
    console.log("Name:", this.name);
    console.log("Email:", this.email);
    console.log("Password:", this.password);

    if (this.name.trim() ==='' || 
    this.email.trim()=== '' || 
    this.password.trim()=== ''){
      alert('Please fill all fields');
      return;
    }

    this.auth.register({
      name:this.name,
      email:this.email,
      password:this.password
    });

    alert("Registration Successful");

    this.router.navigate(['/login']);

  }

}
