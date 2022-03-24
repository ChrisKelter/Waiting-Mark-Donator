import { Component, Inject } from '@angular/core';
import {ApiService} from "../service/api.service";

@Component({
  selector: 'app-fetch-data',
  templateUrl: './fetch-data.component.html'
})
export class FetchDataComponent {
  public forecasts: WeatherForecast[] = [];

  constructor(apiService: ApiService) {
    apiService.get<WeatherForecast[]>('/weatherforecast').subscribe(
      result => this.forecasts = result,
      error => console.log(error)
    );
  }
}

interface WeatherForecast {
  date: string;
  temperatureC: number;
  temperatureF: number;
  summary: string;
}
