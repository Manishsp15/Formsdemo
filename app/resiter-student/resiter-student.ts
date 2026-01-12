import { ParseSourceFile } from '@angular/compiler';
import { Component } from '@angular/core';
import { FormArray, FormBuilder,Validators } from '@angular/forms';
@Component({
  selector: 'app-resiter-student',
  standalone: false,
  templateUrl: './resiter-student.html',
  styleUrl: './resiter-student.css',
})
export class ResiterStudent {
  registerStud!:any
  constructor(private fb:FormBuilder){


  this.registerStud=this.fb.group(
    {
      username:['',Validators.required],
      email:['',Validators.email],
      password:['',Validators.required,Validators.minLength(6),Validators.maxLength(10)],
      confirmpassword:['',Validators.required,Validators.minLength(6),Validators.maxLength(10)],
      mobileno:['',Validators.pattern('^[0-9]{10}')],
     // skills:this.fb.array([])
    }
  );
  }
  // getSkills(){
  //   this.registerStud.skills.get('skills') as FormArray;
  // }
  // addSkills(){
  //   this.registerStud.skills.push(this.fb.control('',Validators.required));
  // }

  submit(){
    console.log(this.registerStud.value);
  }

}
