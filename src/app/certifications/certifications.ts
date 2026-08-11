import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './certifications.html',
  styleUrl: './certifications.css'
})
export class CertificationsComponent {

  pendingCertifications = 3;

  enrolledCertifications = 2;

}