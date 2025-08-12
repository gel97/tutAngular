import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class VehicleService {

  constructor(private http: HttpClient) { }

  getVehicles() {
    return this.http.get('https://davaodelnorte.ph/AppData/fuelapi/api/Vehicle');
  }

  addVehicle(vehicle:any){
    return this.http.post('https://davaodelnorte.ph/AppData/fuelapi/api/Vehicle', vehicle);

  }

  editVehicle(vehicle:any){
    return this.http.put('https://davaodelnorte.ph/AppData/fuelapi/api/Vehicle', vehicle);

  }


}
