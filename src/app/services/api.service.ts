import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  baseUrl = 'http://localhost:8080';

  constructor(private http: HttpClient) { }

  register(data: any) {
    return this.http.post(
      `${this.baseUrl}/customer/register`,
      data
    );
  }

  login(data: any) {
    return this.http.post(
      `${this.baseUrl}/auth/login`,
      data
    );
  }

  createBooking(customerId: number, data: any) {
    return this.http.post(
      `${this.baseUrl}/booking/create/${customerId}`,
      data
    );
  }

  getHistory(customerId: number) {
    return this.http.get(
      `${this.baseUrl}/booking/history/${customerId}`
    );
  }

  getInvoice(bookingId: number) {
    return this.http.get(
      `${this.baseUrl}/booking/track/${bookingId}`
    );
  }
}