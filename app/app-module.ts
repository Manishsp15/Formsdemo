import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Logintemplatedriven } from './logintemplatedriven/logintemplatedriven';
import { LoginformReactive } from './loginform-reactive/loginform-reactive';
import { RouterLink, RouterLinkActive, RouterModule } from '@angular/router';
import { Registeruser } from './registeruser/registeruser';
import { ResiterStudent } from './resiter-student/resiter-student';

@NgModule({
  declarations: [
    App,
    Logintemplatedriven,
    LoginformReactive,
    Registeruser,
    ResiterStudent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    RouterModule,
    FormsModule,//template driven forms
    ReactiveFormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
