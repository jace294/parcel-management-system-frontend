import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './history.component.html',
  styleUrl: './history.component.css'
})
export class HistoryComponent implements OnInit {

  bookings: any[] = [];

  constructor(
    private apiService: ApiService,
    private router: Router
  ) { }

  ngOnInit(): void {

    const customerId = Number(
      localStorage.getItem('customerId')
    );

    this.apiService.getHistory(customerId)
      .subscribe({

        next: (response: any) => {

          this.bookings = response;
        },

        error: (error) => {
          console.log(error);
        }
      });
  }

  openInvoice(id: number) {

    this.router.navigate(['/invoice', id]);
  }
  logout() {

  localStorage.clear();

  this.router.navigate(['/']);
}
}