import { Routes } from '@angular/router';
import { AboutPageComponent } from './pages/about-page.component';
import { HomePageComponent } from './pages/home-page.component';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
    title: "L'Atelier | Jewelry"
  },
  {
    path: 'about',
    component: AboutPageComponent,
    title: "L'Atelier | About Us"
  },
  {
    path: '**',
    redirectTo: ''
  }
];
