import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { AdminComponent } from './admin/admin';
import { BooksComponent } from './books/books';
import { RosariesComponent } from './rosaries/rosaries';
import { PersonalizeComponent } from './personalize/personalize';
import { authGuard } from './auth.guard';
import { LoginComponent } from './login/login';


export const routes: Routes = [
  { path: '', component: HomeComponent },       // Inicio / Tienda general
  { path: 'books', component: BooksComponent }, // Books
  { path: 'rosaries', component: RosariesComponent }, // Rosaries
  { path: 'personalize', component: PersonalizeComponent }, // Rosaries
  { path: 'admin',
    component: AdminComponent,
    canActivate: [authGuard]
   },
  { path: 'login', component: LoginComponent},
  { path: '**', redirectTo: '', pathMatch: 'full' }              
];