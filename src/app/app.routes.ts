import { Routes } from '@angular/router';
import { LibrayForm } from './libray-form/libray-form';
import { Student } from './student/student';
import { Parent } from './parent/parent';
import { Details } from './details/details';
import { Crud } from './crud/crud';
import { Parent1 } from './parent1/parent1';

export const routes: Routes = [
  {
    path: '',
    component: Student,
  },
  {
    path: 'library',
    component: LibrayForm,
  },
  {
    path: 'parent',
    component: Parent,
  },
  {
    path: 'details',
    component: Details,
  },
  {
    path: 'crud',
    component: Crud,
  },
  {
    path: 'details/:id',
    component: Details,
  },
  {
    path: 'parent1',
    component: Parent1,
  },
];
