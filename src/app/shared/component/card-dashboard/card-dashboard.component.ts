import { Component, OnInit } from '@angular/core';
import { ICard } from '../../models/icard';
import { postArr } from '../../const/card';

@Component({
  selector: 'app-card-dashboard',
  templateUrl: './card-dashboard.component.html',
  styleUrls: ['./card-dashboard.component.scss']
})
export class CardDashboardComponent implements OnInit {
newCardArr :Array<ICard> = postArr
  constructor() { }

  ngOnInit(): void {
  }
trackByPostId(index:number, id:ICard){
  return id
}
}
