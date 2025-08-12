import { Routes } from '@angular/router';
import { Home } from './home/home';
import { EmployeeDetails } from './employee-details/employee-details';
import { Login } from './login/login';
import { MainLayout } from './layout/main-layout/main-layout';
import { Vehicle } from './vehicle/vehicle';

export const routes: Routes = [
  {
    path: '',
    component: MainLayout,
    children: [
      {
        path: '',
        component: Home,
      },
      {
        path: 'employee',
        component: EmployeeDetails,
      },
      {
        path: 'vehicle',
        component: Vehicle
      }
    ],
  },
  {
    path: 'login',
    component: Login,
  },

];
