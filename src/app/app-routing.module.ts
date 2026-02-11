import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import {PipeComponent} from "./components/pipe/pipe.component";
import {CustomPipeComponent} from "./components/custom-pipe/custom-pipe.component";

const routes: Routes = [
  { path: 'pipe', component: PipeComponent },
  { path: 'custom-pipe', component: CustomPipeComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
