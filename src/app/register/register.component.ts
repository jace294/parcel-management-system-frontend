import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {

  customer = {
    customerName: '',
    email: '',
    address: '',
    mobileNumber: ''
  };

  username = '';
  password = '';

  constructor(
  private apiService: ApiService,
  private router: Router
) { }

  register() {
    if (this.password.length < 8) {

  alert('Password must contain minimum 8 characters');

  return;
}

    const request = {
      customer: this.customer,
      username: this.username,
      password: this.password
    };

    this.apiService.register(request).subscribe({
      next: (response) => {
        console.log(response);
        alert('Registration Successful');
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.log(error);
      }
    });
  }
}