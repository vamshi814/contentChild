import { Component, ContentChild, ElementRef } from '@angular/core';


@Component({
  selector: 'app-child1',
  
  templateUrl: './child1.html',
  styleUrls: ['./child1.css'],
})
export class Child1 {

  @ContentChild('para1') para1Property : ElementRef | undefined;

  name : string = "charan";

  sendData(){
    console.log(this.para1Property?.nativeElement.textContent);
  }

}
