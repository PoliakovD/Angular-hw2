import { Component } from '@angular/core';
import { ModalComponent } from './modal-component/modal-component';
import {FooterDirective} from '../../directives/footer-directive';

@Component({
  selector: 'app-child-view',
  imports: [ModalComponent, FooterDirective],
  templateUrl: './child-view-component.html',
  styleUrl: './child-view-component.css',
})
export class ChildViewComponent {}
