import { Routes } from '@angular/router';

import { RegisterComponent } from './register/register';
import { LoginComponent } from './login/login';
import { HomeComponent } from './home/home';

export const routes: Routes = [

{path:'',redirectTo:'login',pathMatch:'full'},

{path:'register',component:RegisterComponent},

{path:'login',component:LoginComponent},

{path:'home',component:HomeComponent}

];
