import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { RefactoringComponent } from './pages/refactoring.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent
  },
  {
    path: 'refactoring',
    component: RefactoringComponent
  }
];
