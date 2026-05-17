import { Routes } from '@angular/router';
import { Employee } from './employee/employee'
import { ListEmployee } from './list-employee/list-employee';
import { Component } from '@angular/core'; 


export const routes: Routes = [
{ path: 'add', component: Employee },
{ path: 'list',component: ListEmployee},
{ path: '', redirectTo: 'add', pathMatch: 'full'}
];



