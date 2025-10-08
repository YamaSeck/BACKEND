import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router';
@Component({
  selector: 'app-layout',
  templateUrl: './layout.html',  
  styleUrls: ['./layout.scss'],
  imports: [RouterOutlet,  RouterModule],
  standalone: true   
})
export class LayoutComponent { }          
