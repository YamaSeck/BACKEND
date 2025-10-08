import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {ReactiveFormsModule,FormBuilder,FormGroup, Validators, AbstractControl,ValidationErrors} from '@angular/forms';
import { RouterModule, Router } from '@angular/router';

// ✅ Validation du domaine de l'email
export function emailUgbValidator(control: AbstractControl): ValidationErrors | null {
  const email = control.value as string;
  if (!email) return null;
  return email.endsWith('@ugb.edu.sn') ? null : { invalidDomain: true };
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.scss']
})
export class RegisterComponent {
  registerForm: FormGroup;
  errorMessage = '';
  successMessage = '';

  constructor(private fb: FormBuilder, private router: Router) {
    this.registerForm = this.fb.group({
      nom: ['', Validators.required],
      prenom: ['', Validators.required],
      departement: ['', Validators.required],
      poste: ['', Validators.required],
      numeroProfessionnel: ['', [Validators.required, Validators.pattern(/^\d{5,}$/)]],
      email: ['', [Validators.required, Validators.email, emailUgbValidator]],
      password: ['', Validators.required]
    });
  }

  onRegister() {
    this.errorMessage = '';
    this.successMessage = '';

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      this.errorMessage = 'Veuillez remplir correctement tous les champs.';
      return;
    }

    const userData = this.registerForm.value;
    localStorage.setItem('registeredUser', JSON.stringify(userData));

    this.successMessage = 'Compte créé avec succès ! Redirection...';
    setTimeout(() => this.router.navigate(['/auth']), 1500);
  }

  get f() {
    return this.registerForm.controls;
  }
}
