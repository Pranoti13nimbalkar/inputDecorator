import { Component, Input, OnInit } from '@angular/core';
import { IMovies } from '../../models/imovies';

@Component({
  selector: 'app-movie-card',
  templateUrl: './movie-card.component.html',
  styleUrls: ['./movie-card.component.scss']
})
export class MovieCardComponent implements OnInit {
@Input()getMovie! :IMovies
  constructor() { }

  ngOnInit(): void {
  }

}
