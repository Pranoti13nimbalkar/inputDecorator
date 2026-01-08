import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';


import { AppComponent } from './app.component';
import { CardDashboardComponent } from './shared/component/card-dashboard/card-dashboard.component';
import { CardComponent } from './shared/component/card/card.component';
import { MobileCardComponent } from './shared/component/mobile-card/mobile-card.component';
import { MobileDashboardComponent } from './shared/component/mobile-dashboard/mobile-dashboard.component';
import { MovieCardComponent } from './shared/component/movie-card/movie-card.component';
import { MovieDashboardComponent } from './shared/component/movie-dashboard/movie-dashboard.component';

@NgModule({
  declarations: [
    AppComponent,
    CardDashboardComponent,
    CardComponent,
    MobileCardComponent,
    MobileDashboardComponent,
    MovieCardComponent,
    MovieDashboardComponent
  ],
  imports: [
    BrowserModule,
    MatButtonModule,
    MatIconModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
