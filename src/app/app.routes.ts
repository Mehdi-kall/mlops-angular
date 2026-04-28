import { Routes } from '@angular/router';
import { authGuard } from './guards/auth';
import { Login } from './components/login/login';
import { Dashboard } from './components/dashboard/dashboard';
import { Classification } from './components/classification/classification';
import { Regression } from './components/regression/regression';
import { Clustering } from './components/clustering/clustering';
import { Timeseries } from './components/timeseries/timeseries';
import { History } from './components/history/history';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'dashboard',      component: Dashboard,      canActivate: [authGuard] },
  { path: 'classification', component: Classification, canActivate: [authGuard] },
  { path: 'regression',     component: Regression,     canActivate: [authGuard] },
  { path: 'clustering',     component: Clustering,     canActivate: [authGuard] },
  { path: 'timeseries',     component: Timeseries,     canActivate: [authGuard] },
  { path: 'history',        component: History,        canActivate: [authGuard] },
  { path: '**', redirectTo: 'login' }
];
