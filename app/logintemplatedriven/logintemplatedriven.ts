import { Component } from '@angular/core';

@Component({
  selector: 'app-logintemplatedriven',
  standalone: false,
  templateUrl: './logintemplatedriven.html',
  styleUrl: './logintemplatedriven.css',
})
export class Logintemplatedriven {
  submitdata(f:any){
    console.log(f.value.username);//only username 
    console.log(f.value);//username and password would be prented
  }
}
