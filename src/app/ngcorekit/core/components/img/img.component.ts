import { NgOptimizedImage } from '@angular/common';
import { Component, Input, signal } from '@angular/core';

@Component({
  selector: 'app-img',
  imports: [NgOptimizedImage],
  templateUrl: './img.component.html',
  styleUrl: './img.component.css'
})
export class ImgComponent {

  @Input() src!: string;
  @Input() alt: string = 'Image';
  @Input() width!: number;
  @Input() height!: number;
  @Input() priority: boolean = false;
  @Input() className: string = '';
  @Input() sizes?: string;
  @Input() srcset?: Record<string, string>; // { 'path-to-image.webp': '400w' }
  @Input() fallbackSrc: string = '/assets/images/images.png';

  loading = signal(true);
  error = signal(false);

  getSrcSet(): string | undefined {
    if (!this.srcset) return undefined;
    return Object.entries(this.srcset).map(([url, size]) => `${url} ${size}`).join(', ');
  }

  onLoad() {
    this.loading.set(false);
  }

  onError() {
    if (!this.error()) {
      this.error.set(true);
      this.loading.set(false);
    }
  }
}
