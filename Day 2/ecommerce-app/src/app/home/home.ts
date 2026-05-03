import { Component } from '@angular/core';
import { Slider } from '../slider/slider';
import { Products } from '../products/products';

@Component({
  selector: 'app-home',
  imports: [Slider, Products],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}
