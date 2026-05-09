import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-booking',
  standalone: true,
  imports: [],
  templateUrl: './booking.component.html',
  styleUrl: './booking.component.css'
})
export class BookingComponent {

  constructor(private router: Router) { }

  createBooking() {

    console.log('dashboard clicked');

    this.router.navigate(['/create-booking']);
  }

  openHistory() {

    this.router.navigate(['/history']);
  }
  logout() {

  localStorage.clear();

  this.router.navigate(['/']);
}
}