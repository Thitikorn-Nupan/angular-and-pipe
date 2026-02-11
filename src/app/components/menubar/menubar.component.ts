import { Component } from '@angular/core';

@Component({
  selector: 'app-menubar',
  templateUrl: './menubar.component.html',
  styleUrl: './menubar.component.css'
})
export class MenubarComponent {
  protected navBars : {label : string,routerLink:string , style: any }[]
  constructor() {
    this.navBars = [
      {label : 'Understand Pipe Components',routerLink:'',style : null},
      {label : 'Pipe',routerLink:'pipe',style : {'cursor' : 'pointer'}},
      {label : 'Custom Pipe',routerLink:'custom-pipe',style : {'cursor' : 'pointer'}},
    ]
  }
}
