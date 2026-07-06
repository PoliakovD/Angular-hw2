import { Component, Input, } from '@angular/core';
import {HighlightDirective} from '../../directives/highlight-directive';

@Component({
  selector: 'app-my-directive',
  imports: [HighlightDirective],
  templateUrl: './my-directive-component.html',
  styleUrl: './my-directive-component.css',
})
export class MyDirectiveComponent {
  constructor() {}
  @Input() private highlight_color: string = 'yellow';
}
