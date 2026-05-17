import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-list-employee',
  imports: [CommonModule],
  standalone: true,
  templateUrl: './list-employee.html',
  styleUrl: './list-employee.scss',
})
export class ListEmployee implements OnInit{
 

employees: any[] = [];


// constructor(private router: Router) {}
constructor(private http: HttpClient) {}



ngOnInit() {
  // this.employees = JSON.parse(localStorage.getItem('employees') || '[]');

  this.http.get<any[]>('http://localhost:3000/employees')
  .subscribe(data => { 
    this.employees = data;
    console.log("DATA FROM API: ", data);
  });
}


}

