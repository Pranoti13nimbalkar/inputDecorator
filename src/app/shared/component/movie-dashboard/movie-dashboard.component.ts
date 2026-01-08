import { Component, OnInit } from '@angular/core';
import { IMovies } from '../../models/imovies';
import { movieArray } from '../../const/movie';

@Component({
  selector: 'app-movie-dashboard',
  templateUrl: './movie-dashboard.component.html',
  styleUrls: ['./movie-dashboard.component.scss']
})
export class MovieDashboardComponent implements OnInit {
newMovieArr: Array<IMovies> = movieArray
  constructor() { }

  ngOnInit(): void {
  }
trackById(index:number, id:IMovies){
  return id
}


}
