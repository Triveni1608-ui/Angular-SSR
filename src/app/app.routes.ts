import { Routes } from '@angular/router';
import { Cdk } from './components/cdk/cdk';
import { App } from './app';

export const routes: Routes = [
  { path: '', redirectTo: 'cdk', pathMatch: 'full' },
  { path: 'cdk', component: Cdk },
  //  { path: 'index', component: App },
];
