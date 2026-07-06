import { Directive, ElementRef, Input, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appFooter]',
  standalone: true,
})
export class FooterDirective {
  constructor(
    private el: ElementRef,
    private renderer: Renderer2,
  ) {}
  applyHighlight() {
    this.renderer.setStyle(this.el.nativeElement, 'border', '2px dashed #ffc107');
    this.renderer.setStyle(this.el.nativeElement, 'padding', '8px');
    this.renderer.setStyle(this.el.nativeElement, 'margin-top', '12px');
  }
}
