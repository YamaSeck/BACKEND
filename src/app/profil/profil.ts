import { Component } from '@angular/core';

@Component({
  selector: 'app-profil',
  standalone: true,
  templateUrl: './profil.html',
  styleUrls: ['./profil.scss'],
  imports: []
})
export class ProfilComponent {
  nom = 'Mariama Seck';
  poste = 'Développeuse Full Stack';
  service = 'Informatique';
  localisation = 'Dakar, Sénégal';
  email = 'seck.mariama1@ugb.edu.sn';
  telephone = '+221 77 000 0000';
  role = 'Super Admin';
  derniereConnexion = '13/10/2025 16:00';
  photo = 'assets/profil.jpg'; // ajouter la photo dans assets
}
