import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Member {
  id: number;
  name: string;
  username: string;
  email: string;
  website: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private http = inject(HttpClient);
  private readonly teamUrl = "https://jsonplaceholder.typicode.com/users";

  getData(): Observable<Member[]> {
    return this.http.get<Member[]>(this.teamUrl);
  }

  getTeamUrl(): string {
    return this.teamUrl;
  }
} 