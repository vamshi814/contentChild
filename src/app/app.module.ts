import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';

import { Parent1 } from './parent1/parent1';
import { Child1 } from './child1/child1';

@NgModule({
  declarations: [
    AppComponent,
    Parent1,
    Child1
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
