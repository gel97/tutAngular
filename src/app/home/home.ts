import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  imports: [FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  employee:any = {};

  employees = [
    { id: 1, name: 'John Doe', position: 'Software Engineer', department: 'Development' },
    { id: 2, name: 'Jane Smith', position: 'Project Manager', department: 'Management' },
    { id: 3, name: 'Alice Johnson', position: 'UX Designer', department: 'Design' },
    { id: 4, name: 'Bob Brown', position: 'QA Tester', department: 'Quality Assurance' }
  ]

  addEmployee(){
    console.log(this.employee);
    this.employees.push(this.employee);
  }

  editEmployee(employee: any){
    console.log(employee);
  }
}
