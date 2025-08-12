import { Component, inject, OnInit } from '@angular/core';
import { VehicleService } from '../service/vehicle-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-vehicle',
  imports: [FormsModule],
  templateUrl: './vehicle.html',
  styleUrl: './vehicle.css'
})
export class Vehicle implements OnInit {
  vehicleService = inject(VehicleService);

  vehicle:any = {};
  vehicles:any = [];

  isAdd:boolean = true;

  ngOnInit(): void {
    this.getVehicles();
    console.log("vehicle init")
  }

  getVehicles(){
    this.vehicleService.getVehicles().subscribe({
      next: (response:any) =>{
        console.log(response);
        this.vehicles = response;

        console.log("vehicles: ", this.vehicles)
      },
      error: (err:any) => {
      }
    })
  }

  addVehicle(){
    this.vehicleService.addVehicle(this.vehicle).subscribe({
       next: (response:any) =>{
        console.log(response)
      },
      error: (err:any) => {
      }
    });
  }

  editVehicle(){
    this.vehicleService.editVehicle(this.vehicle).subscribe({
       next: (response:any) =>{
        console.log(response)
      },
      error: (err:any) => {
      }
    });
  }
}
