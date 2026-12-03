import { Component, inject, OnInit } from '@angular/core';
import { ParkService } from '../services/park-service';
import { Router } from '@angular/router';
import { Park } from '../models/park';

@Component({
  imports: [],
  selector: 'app-park-list',
  styleUrl: './park-list.css',
  templateUrl: './park-list.html',
})
export class ParkList implements OnInit {
  private readonly parkService = inject(ParkService);
  private readonly router = inject(Router);
  parks = this.parkService.parks;

  ngOnInit(): void {
    this.parkService.getParks().subscribe({
      error: () => this.router.navigate(['/error'])
    });
  }

  onInfos(id: string) {
    this.router.navigate(['/parks', id]);
  }

  onLike(p: Park) {
    this.parkService.updatePark({ ...p, nblikes: p.nblikes + 1 }).subscribe();
  }

  onDelete(id: string) {
    this.parkService.deletePark(id).subscribe();
  }
}