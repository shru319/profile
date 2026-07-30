import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({

selector:'app-home',
standalone:true,
imports:[CommonModule],
templateUrl:'./home.html',
styleUrls:['./home.css']

})

export class HomeComponent{

user:any={};

constructor(

private auth:AuthService,
private router:Router

){

this.user=this.auth.getUser();

}

logout(){

this.auth.logout();

this.router.navigate(['/login']);

}

}


