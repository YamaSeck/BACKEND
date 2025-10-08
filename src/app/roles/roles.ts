// src/app/roles/roles.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';

interface Utilisateur {
  id: number;
  nom: string;
  prenom: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-roles',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './roles.html',
  styleUrls: ['./roles.scss']
})
export class RolesComponent {
  utilisateurs: Utilisateur[] = [];
  rolesDisponibles = ['Administrateur', 'Éditeur', 'Utilisateur'];
  userForm: FormGroup;
  isEditing = false;
  editingId: number | null = null;
  private storageKey = 'utilisateurs_boaconnect';

  constructor(private fb: FormBuilder) {
    this.userForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      role: ['', Validators.required]
    });
    this.loadUsers();
  }

  get f(): { [key: string]: AbstractControl } {
    return this.userForm.controls;
  }

  private loadUsers() {
    const s = localStorage.getItem(this.storageKey);
    this.utilisateurs = s ? JSON.parse(s) : [];
  }

  private saveUsers() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.utilisateurs));
  }

  onSubmit() {
    if (this.userForm.invalid) {
      this.userForm.markAllAsTouched();
      return;
    }

    const form = this.userForm.value as Omit<Utilisateur, 'id'>;

    if (this.isEditing && this.editingId != null) {
      const index = this.utilisateurs.findIndex(u => u.id === this.editingId);
      if (index !== -1) this.utilisateurs[index] = { id: this.editingId, ...form };
      this.isEditing = false;
      this.editingId = null;
    } else {
      const id = Date.now();
      this.utilisateurs.push({ id, ...form });
    }

    this.saveUsers();
    this.userForm.reset();
  }

  editUser(u: Utilisateur) {
    this.isEditing = true;
    this.editingId = u.id;
    this.userForm.patchValue({
      nom: u.nom,
      prenom: u.prenom,
      email: u.email,
      role: u.role
    });
  }

  deleteUser(id: number) {
    if (!confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) return;
    this.utilisateurs = this.utilisateurs.filter(u => u.id !== id);
    this.saveUsers();
  }

  changeRole(u: Utilisateur, newRole: string) {
    const index = this.utilisateurs.findIndex(x => x.id === u.id);
    if (index !== -1) {
      this.utilisateurs[index].role = newRole;
      this.saveUsers();
    }
  }

  getRoleClass(role: string) {
    switch (role) {
      case 'Administrateur': return 'role-admin';
      case 'Éditeur': return 'role-editeur';
      default: return 'role-user';
    }
  }
}
