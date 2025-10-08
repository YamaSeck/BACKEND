import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss']
})
export class DashboardComponent {
  // === Données de démonstration ===
  utilisateursConnectes = 125;
  publications = 18;
  documents = 42;

  // === Liste des tâches ===
  taches = [
    { titre: 'Finalisation du rapport mensuel', responsable: 'A. Diop', etat: 'En cours', echeance: '08/10/2025' },
    { titre: 'Mise à jour du trombinoscope', responsable: 'M. Ndiaye', etat: 'En attente', echeance: '10/10/2025' },
    { titre: 'Validation des publications', responsable: 'F. Ba', etat: 'Terminé', echeance: '05/10/2025' },
  ];

  // === Méthode pour renvoyer une classe selon l’état ===
  getEtatClass(etat: string): string {
    switch (etat) {
      case 'En cours':
        return 'tag in-progress';
      case 'En attente':
        return 'tag waiting';
      case 'Terminé':
        return 'tag done';
      default:
        return 'tag';
    }
  }
}
