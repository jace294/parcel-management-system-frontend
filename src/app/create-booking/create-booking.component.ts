import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-create-booking',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './create-booking.component.html',
  styleUrl: './create-booking.component.css'
})
export class CreateBookingComponent {

  booking = {

    receiverName: '',
    receiverAddress: '',
    receiverPin: '',
    receiverMobile: '',
    parcelWeight: 0,
    parcelDescription: '',
    deliveryType: 'STANDARD',
    packingPreference: 'BOX'
  };

  constructor(
    private apiService: ApiService,
    private router: Router
  ) { }

  createBooking() {

    if (
  !this.booking.receiverName ||
  !this.booking.receiverAddress ||
  !this.booking.receiverPin ||
  !this.booking.receiverMobile ||
  !this.booking.parcelDescription ||
  this.booking.parcelWeight <= 0
) {
  alert('Please fill all fields');
  return;
}

    const customerId = Number(
      localStorage.getItem('customerId')
    );

    this.apiService.createBooking(
      customerId,
      this.booking
    ).subscribe({

      next: (response: any) => {

        alert('Booking Created');

        this.router.navigate([
          '/invoice',
          response.bookingId
        ]);
      },

      error: (error) => {
        console.log(error);
      }
    });
  }
  logout() {

  localStorage.clear();

  this.router.navigate(['/']);
}
}