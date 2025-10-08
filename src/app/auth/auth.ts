import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './auth.html',
  styleUrls: ['./auth.scss']
})

export class AuthComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';

  constructor(private router: Router) {}

  login() {
    this.errorMessage = '';

    // Vérification du mail
    if (!this.email.endsWith('@ugb.edu.sn')) {
      this.errorMessage = "Ce mail n'est pas un mail de la BOA (il doit se terminer par @ugb.edu.sn)";
      return;
    }

    // Vérification du mot de passe
    if (!this.password) {
      this.errorMessage = 'Le mot de passe est obligatoire.';
      return;
    }

    if (this.password !== 'passer') {
      this.errorMessage = 'Mot de passe incorrect.';
      return;
    }

    // Si tout est correct → redirection
    this.router.navigate(['/dashboard']);
  }
}