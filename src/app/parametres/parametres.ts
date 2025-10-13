import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-parametres',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './parametres.html',
  styleUrls: ['./parametres.scss']
})
export class ParametresComponent {

  selectedLanguage = 'fr';
  darkMode = false;
  newPassword = '';

  onProfilePictureChange(event: any) {
    const file = event.target.files[0];
    console.log('Photo sélectionnée :', file);
    // Ici tu pourras envoyer le fichier à ton backend plus tard
  }

  updateProfile() {
    console.log('Profil mis à jour');
  }

  changeLanguage() {
    console.log('Langue changée en :', this.selectedLanguage);
  }

  toggleDarkMode() {
    document.body.classList.toggle('dark-theme', this.darkMode);
  }

  updatePassword() {
    console.log('Nouveau mot de passe :', this.newPassword);
  }
}
