import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ReactiveFormsModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'tutAngular';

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
