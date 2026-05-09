import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService } from '../services/api.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  username = '';
  password = '';

  constructor(
    private apiService: ApiService,
    private router: Router
  ) { }

  login() {

    const request = {
      username: this.username,
      password: this.password
    };

    this.apiService.login(request).subscribe({

      next: (response: any) => {

       if (response.customer) {

  localStorage.setItem(
    'customerId',
    response.customer.customerId
  );
}

        localStorage.setItem(
          'role',
          response.role
        );

        if (response.role === 'ADMIN') {

  this.router.navigate(['/admin-dashboard']);

} else {

  this.router.navigate(['/booking']);
}
      },

      error: (error) => {
        console.log(error);
        alert('Invalid Credentials');
      }
    });
  }
}