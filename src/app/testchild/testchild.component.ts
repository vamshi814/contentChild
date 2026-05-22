import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-testchild',
  templateUrl: './testchild.component.html',
  styleUrls: ['./testchild.component.css']
})
export class TestchildComponent {
  @Input()
  name : string = "testchild";

}
