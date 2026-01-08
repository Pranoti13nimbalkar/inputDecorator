import { Component, OnInit } from '@angular/core';
import { IMobile } from '../../models/imobile';
import { mobileArr } from '../../const/mobile';

@Component({
  selector: 'app-mobile-dashboard',
  templateUrl: './mobile-dashboard.component.html',
  styleUrls: ['./mobile-dashboard.component.scss']
})
export class MobileDashboardComponent implements OnInit {
newMobileArr :Array<IMobile> =mobileArr
  constructor() { }

  ngOnInit(): void {
  }

}
