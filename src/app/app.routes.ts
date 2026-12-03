import { Routes } from '@angular/router';
import { ParkSelected } from './application/exercice/components/park-selected/park-selected';
import { ParkList } from './application/exercice/components/park-list/park-list';
;

export const routes: Routes = [
    {path:'',redirectTo:'parks', pathMatch:'full'},
    {path: 'parks',component: ParkList},
    {path: 'parks/:id' , component :ParkSelected},
    {path: '**', component : Error}
];
