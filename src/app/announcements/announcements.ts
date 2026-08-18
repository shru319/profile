import { Component } from '@angular/core';
import {RouterLink } from '@angular/router';

@Component({
  selector: 'app-announcements',
  standalone:true,
  imports: [RouterLink],
  templateUrl: './announcements.html',
  styleUrl: './announcements.css',
})
export class AnnouncementsComponent {}
