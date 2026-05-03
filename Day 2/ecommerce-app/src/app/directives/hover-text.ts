import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appHoverText]',
})
export class HoverTextDirective {
  constructor(private el: ElementRef) {}

  @HostListener('mouseenter') onMouseEnter() {
    this.el.nativeElement.style.color = 'red';
  }

  @HostListener('mouseout') onMouseOut() {
    this.el.nativeElement.style.color = 'black';
  }
}
