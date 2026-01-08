import { Component, Input, OnInit } from '@angular/core';
import { ICard } from '../../models/icard';

@Component({
  selector: 'app-card',
  templateUrl: './card.component.html',
  styleUrls: ['./card.component.scss']
})
export class CardComponent implements OnInit {
 @Input() getpostInfo! : ICard
  constructor() { }

  ngOnInit(): void {
  }

}
