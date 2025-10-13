import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Publication {
  id: number;
  titre: string;
  contenu: string;
  auteur: string;
  date: string;
}

@Component({
  selector: 'app-publications',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './publications.html',
  styleUrls: ['./publications.scss']
})
export class PublicationsComponent {
  publications: Publication[] = [
    {
      id: 1,
      titre: 'Directives internes - Octobre 2025',
      contenu: 'Nouvelle procédure internes à appliquer...',
      auteur: 'Direction Générale',
      date: '06/10/2025'
    },
    {
      id: 2,
      titre: 'Evénement : BOA Connect Day',
      contenu: 'Journée de sensibilisation autour de l\'intranet.',
      auteur: 'Marketing',
      date: '05/10/2025'
    }
  ];

  // Champs pour l’ajout ou la modification
  titre = '';
  contenu = '';
  auteur = '';
  selectedPublication: Publication | null = null;

  // ➕ Ajouter une publication
  addPublication() {
    if (!this.titre || !this.contenu || !this.auteur) return;

    const newPub: Publication = {
      id: Date.now(),
      titre: this.titre,
      contenu: this.contenu,
      auteur: this.auteur,
      date: new Date().toLocaleDateString()
    };

    this.publications.unshift(newPub);
    this.resetForm();
  }

  // 📝 Préparer la modification
  editPublication(pub: Publication) {
    this.selectedPublication = pub;
    this.titre = pub.titre;
    this.contenu = pub.contenu;
    this.auteur = pub.auteur;
  }

  // 💾 Sauvegarder la modification
  updatePublication() {
    if (this.selectedPublication) {
      this.selectedPublication.titre = this.titre;
      this.selectedPublication.contenu = this.contenu;
      this.selectedPublication.auteur = this.auteur;
      this.selectedPublication = null;
      this.resetForm();
    }
  }

  // 🗑️ Supprimer une publication
  deletePublication(id: number) {
    this.publications = this.publications.filter(pub => pub.id !== id);
  }

  // Réinitialiser le formulaire
  resetForm() {
    this.titre = '';
    this.contenu = '';
    this.auteur = '';
  }
}
