import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { AdminComponent } from './admin/admin';
import { BooksComponent } from './books/books';
import { RosariesComponent } from './rosaries/rosaries';
import { PersonalizeComponent } from './personalize/personalize';


export const routes: Routes = [
  { path: '', component: HomeComponent },       // Inicio / Tienda general
  { path: 'admin', component: AdminComponent }, // Dashboard admin
  { path: 'books', component: BooksComponent }, // Books
  { path: 'rosaries', component: RosariesComponent }, // Rosaries
  { path: 'personalize', component: PersonalizeComponent }, // Rosaries
  { path: '**', redirectTo: '', pathMatch: 'full' }              
];