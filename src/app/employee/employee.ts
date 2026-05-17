import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';


@Component({
  selector: 'app-employee',
  imports: [FormsModule],
  standalone: true,
  templateUrl: './employee.html',
  styleUrl: './employee.scss',
})

export class Employee {
  constructor(private http: HttpClient, private router: Router) {}

employee = {
  emp_code: '',
  emp_department: '',
  name: '',
  address: '',
  city: '',  
};

addEmployee() {
    this.http.post('http://localhost:3000/employees', this.employee)
    // localStorage.setItem('employees', JSON.stringify(this.employees));
    .subscribe(()=> {
    console.log("Employee add")
 
      this.employee = {
       emp_code: '',
        emp_department: '',
         name: '', 
         address: '',
          city: '' 
   };

   this.router.navigate(['/List']);

      });
}

}



// employees: any[] =  []; 

// ngOnInit() {
//   this.employees = JSON.parse(localStorage.getItem('employees') || '[]');
// }