import { Component, input, output } from '@angular/core';
import { Conference } from '../../models/conference';
import { CommonModule } from '@angular/common';
import { Event } from '@angular/router';

@Component({
  selector: 'app-card',
  imports: [CommonModule],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  confCard=input.required<Conference>()
  addFav=output<Conference>()
  addlike=output<number>()
}
