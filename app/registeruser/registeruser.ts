import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-registeruser',
  standalone: false,
  templateUrl: './registeruser.html',
  styleUrl: './registeruser.css',
})
export class Registeruser {
  registerForm=new FormGroup(
    {
      username:new FormControl('',Validators.required),
      email:new FormControl('',[Validators.required,Validators.email]),
      password:new FormControl('',Validators.required),
      confirmpassword:new FormControl('',Validators.required),
      mobileno:new FormControl('',Validators.pattern('^[0-9]{10}'))
    }
  )
  CreateUser(){
    console.log(this.registerForm.value)
  }
}
