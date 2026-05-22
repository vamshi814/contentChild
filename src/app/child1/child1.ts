import { Component, ContentChild, ContentChildren, ElementRef, QueryList } from '@angular/core';


@Component({
  selector: 'app-child1',
  
  templateUrl: './child1.html',
  styleUrls: ['./child1.css'],
})
export class Child1 {

   name : string = "charan";

  @ContentChild('para1') para1Property : ElementRef | undefined;

 @ContentChildren('para1') paraEls: QueryList<ElementRef> | undefined;

  sendData(){
    // console.log(this.para1Property?.nativeElement.textContent);

    console.log(this.paraEls?.forEach((el)=>{
      console.log(el.nativeElement.textContent);
    }));
  }

}
