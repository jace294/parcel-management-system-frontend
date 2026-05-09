import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../services/api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-invoice',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './invoice.component.html',
  styleUrl: './invoice.component.css'
})
export class InvoiceComponent implements OnInit {

  booking: any;

  constructor(
    private route: ActivatedRoute,
    private apiService: ApiService
  ) { }

  ngOnInit(): void {

    const bookingId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.apiService.getInvoice(bookingId)
      .subscribe({

        next: (response) => {

          this.booking = response;
        },

        error: (error) => {
          console.log(error);
        }
      });
  }
}