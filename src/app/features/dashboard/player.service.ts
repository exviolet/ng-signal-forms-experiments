import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface PlayerSpecifications {
  speed: number;
  strikes: number;
  passes: number;
  dribbling: number;
  defense: number;
  physical_training: number;
}

export interface Player {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  username: string;
  specifications: PlayerSpecifications;
}

@Injectable({
  providedIn: 'root',
})
export class PlayerService {
  private http = inject(HttpClient);

  private apiUrl = 'http://192.168.1.85:8000/api/players/';

  getPlayerStats(): Observable<Player> {
    return this.http.get<Player>(this.apiUrl);
  }
}
