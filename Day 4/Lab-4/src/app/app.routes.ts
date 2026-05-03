import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { Clock } from './components/clock/clock';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: Dashboard },
  { path: 'clock', component: Clock },
];
