import { Component, Input } from '@angular/core';
import { IProduct } from '../Interfaces/Iproduct';
import { TruncatePipe } from '../pipes/truncate.pipe';
import { StarPipe } from '../pipes/star-pipe';
import { HoverTextDirective } from '../directives/hover-text';
import { ScaleElement } from '../directives/scale-element';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-productcard',
  imports: [TruncatePipe, StarPipe, HoverTextDirective, ScaleElement, RouterLink],
  templateUrl: './productcard.html',
  styleUrl: './productcard.css',
})
export class Productcard {
  @Input() product: IProduct | null = null;

  addToCart() {
    alert('Product added to cart!');
  }
}
