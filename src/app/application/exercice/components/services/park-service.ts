import { inject, Service, signal } from '@angular/core';
import { Park } from '../models/park';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

const url = 'http://localhost:3002/parks';

@Service()
export class ParkService {
  private readonly _http = inject(HttpClient);
  private readonly _parks = signal<Park[]>([]);
  parks = this._parks.asReadonly();

  getParks(): Observable<Park[]> {
    return this._http.get<Park[]>(url)
      .pipe(tap(all => this._parks.set(all)));
  }

  getParkById(id: string): Observable<Park> {
    return this._http.get<Park>(`${url}/${id}`);
  }

  deletePark(id: string): Observable<Park> {
    return this._http.delete<Park>(`${url}/${id}`).pipe(
      tap(() => this._parks.update(list => list.filter(p => p.id !== id))));
  }

  updatePark(park: Park): Observable<Park> {
    return this._http.put<Park>(`${url}/${park.id}`, park).pipe(
      tap(update => this._parks.update(list =>
        list.map(p => p.id === update.id ? update : p))));
  }
}