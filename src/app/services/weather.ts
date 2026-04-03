import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class WeatherService {
  private http = inject(HttpClient);

  private apiKey = '47bc65e8b15c72056bf3f7f66767d14b';

  getWeather(city: string) {
    const encodedCity = encodeURIComponent(city); 

    return this.http.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&appid=${this.apiKey}&units=metric`
    );
  }
}