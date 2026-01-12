import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Logintemplatedriven } from './logintemplatedriven/logintemplatedriven';
import { LoginformReactive } from './loginform-reactive/loginform-reactive';
import { Registeruser } from './registeruser/registeruser';
import { ResiterStudent } from './resiter-student/resiter-student';

const routes: Routes = [
  {path:"Login",component:Logintemplatedriven},
  {path:"LoginValidations",component:LoginformReactive},
  {path:"Register",component:Registeruser},
  {path:"ResiterStudent",component:ResiterStudent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
