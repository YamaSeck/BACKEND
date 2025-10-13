
import { Routes } from '@angular/router';
import { TachesComponent } from './taches/taches';
import { DashboardComponent } from './dashboard/dashboard';
import { LayoutComponent } from './layout/layout';
import { AuthComponent } from './auth/auth';
import { RegisterComponent } from './register/register';
import { EvenementsComponent } from './evenements/evenements';
import { NotificationsComponent } from './notifications/notifications';
import { ApplicationsComponent } from './applications/applications';
import { ProfilComponent } from './profil/profil';
import { ParametresComponent } from './parametres/parametres';
import{ RolesComponent } from './roles/roles';
import { PublicationsComponent } from './publications/publications';

export const routes: Routes = [
 
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'taches', component: TachesComponent },
      {path: 'evenements',component:EvenementsComponent},
      { path: 'notifications', component: NotificationsComponent },
      { path: 'applications', component: ApplicationsComponent },
      { path: 'profil', component: ProfilComponent },
      { path: 'parametres', component: ParametresComponent },
      { path: 'roles', component: RolesComponent },
      { path: 'publications', component: PublicationsComponent }
    
    ],
  },
  { path: 'auth', component: AuthComponent },
  { path: 'register', component: RegisterComponent },

  ];
