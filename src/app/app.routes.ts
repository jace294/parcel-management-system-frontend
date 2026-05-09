import { Routes } from '@angular/router';

import { RegisterComponent } from './register/register.component';
import { LoginComponent } from './login/login.component';
import { BookingComponent } from './booking/booking.component';
import { CreateBookingComponent } from './create-booking/create-booking.component';
import { HistoryComponent } from './history/history.component';
import { AdminDashboardComponent } from './admin-dashboard/admin-dashboard.component';
import { InvoiceComponent } from './invoice/invoice.component';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [

    { path: '', component: LoginComponent },

    { path: 'register', component: RegisterComponent },

    {
  path: 'booking',
  component: BookingComponent,
  canActivate: [authGuard]
},

{
  path: 'create-booking',
  component: CreateBookingComponent,
  canActivate: [authGuard]
},

{
  path: 'history',
  component: HistoryComponent,
  canActivate: [authGuard]
},

{
  path: 'invoice/:id',
  component: InvoiceComponent,
  canActivate: [authGuard]
},

{
  path: 'admin-dashboard',
  component: AdminDashboardComponent,
  canActivate: [authGuard]
},
{
  path: '**',
  redirectTo: ''
}
];