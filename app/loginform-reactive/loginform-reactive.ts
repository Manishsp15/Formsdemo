import { Component } from '@angular/core';
import {FormGroup, FormControl,Validators} from '@angular/forms';

@Component({
  selector: 'app-loginform-reactive',
  standalone: false,
  templateUrl: './loginform-reactive.html',
  styleUrl: './loginform-reactive.css',
})
export class LoginformReactive {
  loginform=new FormGroup({
    username:new FormControl('',Validators.required),
    password:new FormControl('',[Validators.required,Validators.minLength(6)])
  }
);
submitData(){
  console.log(this.loginform.value)
}
}
