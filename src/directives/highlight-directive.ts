import { Directive, HostListener, Renderer2, ElementRef, Input } from '@angular/core';

@Directive({
  selector: '[Highlight]',
  standalone: true,
})
export class HighlightDirective {
  private defaultColor: string = '';
  private color: string = 'yellow';
  constructor(
    private element: ElementRef,
    private renderer: Renderer2,
  ) {
    this.defaultColor = window.getComputedStyle(this.element.nativeElement).backgroundColor;
  }
  @Input('Highlight') set set(color: string) {
    if (color) {
      this.color = color;
    }
  }
  @HostListener('mouseenter') onMouseEnter() {
    this.renderer.setStyle(this.element.nativeElement, 'background-color', this.color);
  }
  @HostListener('mouseleave') onMouseLeave() {
    this.renderer.setStyle(this.element.nativeElement, 'background-color', this.defaultColor);
  }
}
