import { Directive, HostBinding, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
})
export class Highlight {
  @Input() appHighlight = '#00d2ff33';

  @HostBinding('style.boxShadow') boxShadow!: string;
  @HostBinding('style.borderColor') borderColor!: string;
  @HostBinding('style.transition') transition = 'all 0.3s ease';

  @HostListener('mouseenter') onMouseEnter() {
    this.boxShadow = `0 0 20px ${this.appHighlight}`;
    this.borderColor = '#00d2ff';
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.boxShadow = 'none';
    this.borderColor = '#222'; 
  }

}
