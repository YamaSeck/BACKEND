import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

interface Evenement {
  id: number;
  titre: string;
  date: string;
  description: string;
  lieu: string;
  invites: string[];
}

@Component({
  selector: 'app-evenements',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './evenements.html',
  styleUrls: ['./evenements.scss']
})
export class EvenementsComponent {
  evenements: Evenement[] = [];
  evenementForm: FormGroup;
  isEditing = false;
  editingId: number | null = null;

  membresBOA = [
    'amadou.sow@ugb.edu.sn',
    'mariama.seck@ugb.edu.sn',
    'fatou.ndiaye@ugb.edu.sn',
    'mbaye.diop@ugb.edu.sn'
  ];

  constructor(private fb: FormBuilder) {
    this.evenementForm = this.fb.group({
      titre: ['', Validators.required],
      date: ['', Validators.required],
      description: ['', Validators.required],
      lieu: ['', Validators.required],
      invites: [[]]
    });
  }

  // ✅ Ajouter ou modifier un événement
  onSubmit() {
    if (this.evenementForm.invalid) {
      alert('Veuillez remplir tous les champs.');
      return;
    }

    const newEvent: Evenement = {
      id: this.isEditing && this.editingId ? this.editingId : Date.now(),
      ...this.evenementForm.value
    };

    if (this.isEditing) {
      // Modifier un événement existant
      const index = this.evenements.findIndex(e => e.id === this.editingId);
      if (index !== -1) {
        this.evenements[index] = newEvent;
      }
      this.isEditing = false;
      this.editingId = null;
    } else {
      // Créer un nouvel événement
      this.evenements.push(newEvent);
    }

    this.evenementForm.reset(); // Réinitialise le formulaire
  }

  // ✏️ Modifier un événement
  editEvenement(evenement: Evenement) {
    this.isEditing = true;
    this.editingId = evenement.id;
    this.evenementForm.patchValue(evenement);
  }

  // 🗑️ Supprimer un événement
  deleteEvenement(id: number) {
    if (confirm('Voulez-vous vraiment supprimer cet événement ?')) {
      this.evenements = this.evenements.filter(e => e.id !== id);
    }
  }

  // 📩 Ajouter ou retirer un invité
  toggleInvite(membre: string) {
    const invites = this.evenementForm.value.invites || [];
    if (invites.includes(membre)) {
      this.evenementForm.patchValue({ invites: invites.filter((m: string) => m !== membre) });
    } else {
      this.evenementForm.patchValue({ invites: [...invites, membre] });
    }
  }
}
