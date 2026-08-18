import { Routes } from '@angular/router';
import { RegisterComponent } from './register/register';
import { LoginComponent } from './login/login';
import { HomeComponent } from './home/home';
import { Attendance } from './attendance/attendance';
import { CourseComponent } from './course/course';
import { CertificationsComponent } from './certifications/certifications';
import { EventsComponent } from './events/events';
import { AnnouncementsComponent } from './announcements/announcements';
export const routes: Routes = [

  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },

  {
    path: 'register',
    component: RegisterComponent
  },

  {
    path: 'login',
    component: LoginComponent
  },

  {
    path: 'home',
    component: HomeComponent
  },

  {
    path: 'attendance',
    component: Attendance
  },

  {
    path: 'course',
    component: CourseComponent
  },

  {
    path: 'certifications',
    component: CertificationsComponent
  },
  {
    path: 'events',
    component: EventsComponent
  },
  {
    path: 'announcements',
    component: AnnouncementsComponent
  },

];