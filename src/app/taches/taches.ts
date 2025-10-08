import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface Tache {
  titre: string;
  responsable: string;
  etat: string;
  echeance: string;
}

@Component({
  selector: 'app-taches',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './taches.html',
  styleUrls: ['./taches.scss']
})
export class TachesComponent {
  // ✅ Liste des tâches existantes
  taches: Tache[] = [
    { titre: 'Préparer le rapport mensuel', responsable: 'A. Diop', etat: 'En cours', echeance: '08/10/2025' },
    { titre: 'Mettre à jour le trombinoscope', responsable: 'M. Ndiaye', etat: 'En attente', echeance: '12/10/2025' },
  ];

  // ✅ Nouvelle tâche
  nouvelleTache: Tache = { titre: '', responsable: '', etat: 'En attente', echeance: '' };

  // ✅ Ajouter une tâche
  ajouterTache() {
    if (this.nouvelleTache.titre.trim() && this.nouvelleTache.responsable.trim()) {
      this.taches.push({ ...this.nouvelleTache });
      this.nouvelleTache = { titre: '', responsable: '', etat: 'En attente', echeance: '' };
    }
  }

  // ✅ Supprimer une tâche
  supprimerTache(index: number) {
    this.taches.splice(index, 1);
  }

  // ✅ Modifier l’état
  changerEtat(tache: Tache, nouvelEtat: string) {
    tache.etat = nouvelEtat;
  }
}
