import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  register(user:any){

    localStorage.setItem('user',JSON.stringify(user));

  }

  login(email:string,password:string){

    const data=localStorage.getItem('user');

    if(!data) return false;

    const user=JSON.parse(data);

    if(user.email===email && user.password===password){

      localStorage.setItem('loggedIn','true');
      return true;

    }

    return false;

  }

  getUser(){

    return JSON.parse(localStorage.getItem('user') || '{}');

  }

  logout(){

    localStorage.removeItem('loggedIn');

  }

  isLoggedIn(){

    return localStorage.getItem('loggedIn')==='true';

  }

}
