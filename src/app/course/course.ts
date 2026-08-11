import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-course',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './course.html',
  styleUrl: './course.css'
})
export class CourseComponent {

  course = 'Full Stack Development' ;


}