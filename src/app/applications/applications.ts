import { Component } from '@angular/core';

@Component({
  selector: 'app-applications',
  standalone: true,
  templateUrl: './applications.html',
  styleUrls: ['./applications.scss']
})
export class ApplicationsComponent {

  openApp(url: string) {
    window.open(url, '_blank');  // ouvre l’application dans un nouvel onglet
  }

}
