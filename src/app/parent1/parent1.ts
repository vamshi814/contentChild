import { Component } from '@angular/core';
import { Child1 } from '../child1/child1';

@Component({
  selector: 'app-parent1',
  
  templateUrl: './parent1.html',
  styleUrls: ['./parent1.css',]
})
export class Parent1 {

  name : string = "megastar";
}
