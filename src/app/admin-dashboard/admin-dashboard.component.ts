import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css'
})
export class AdminDashboardComponent {

  bookingId = 0;

  status = 'BOOKED';

  pickupTime = '';

  dropTime = '';

  message = '';

  booking: any;

  constructor(
  private http: HttpClient,
  private router: Router
) { }

  updateStatus() {

    this.http.put(
      `http://localhost:8080/booking/status/${this.bookingId}?status=${this.status}`,
      {}
    ).subscribe({

      next: () => {

        this.message = 'Status Updated';
      },

      error: () => {

        this.message = 'Update Failed';
      }
    });
  }

  updateTimes() {

    this.http.put(
      `http://localhost:8080/booking/times/${this.bookingId}?pickupTime=${this.pickupTime}&dropTime=${this.dropTime}`,
      {}
    ).subscribe({

      next: () => {

        this.message = 'Times Updated';
      },

      error: () => {

        this.message = 'Update Failed';
      }
    });
  }
  searchBooking() {

  this.http.get(
    `http://localhost:8080/booking/track/${this.bookingId}`
  ).subscribe({

    next: (response) => {

      this.booking = response;
    },

    error: () => {

      this.message = 'Booking Not Found';
    }
  });
}
  logout() {

  localStorage.clear();

  this.router.navigate(['/']);
}
}