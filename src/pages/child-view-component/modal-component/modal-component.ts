import {
  Component,
  ElementRef,
  Renderer2,
  ViewChild,
  ContentChild,
  AfterContentInit,
  signal,
} from '@angular/core';
import { FooterDirective } from '../../../directives/footer-directive';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [],
  templateUrl: './modal-component.html',
  styleUrl: './modal-component.css',
})
export class ModalComponent implements AfterContentInit {
  public isOpen = signal<boolean>(true);

  @ViewChild('closeBtn') set closeBtn(element: ElementRef) {
    if (element) {
      this.renderer.listen(element.nativeElement, 'click', () => {
        this.closeModal();
      });
    }
  }

  @ContentChild(FooterDirective) footerContent!: FooterDirective;

  constructor(private renderer: Renderer2) {}

  ngAfterContentInit() {
    if (this.footerContent) {
      this.footerContent.applyHighlight();
    }
  }

  closeModal() {
    this.isOpen.set(false);
  }
}
