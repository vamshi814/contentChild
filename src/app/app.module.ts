import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';

import { Parent1 } from './parent1/parent1';
import { Child1 } from './child1/child1';
import { TestchildComponent } from './testchild/testchild.component';

@NgModule({
  declarations: [
    AppComponent,
    Parent1,
    Child1,
    TestchildComponent
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
