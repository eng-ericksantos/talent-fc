import { Routes } from '@angular/router';
import { adminGuard } from '../auth/admin.guard';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('../home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'search',
    loadComponent: () => import('../search/search.page').then((m) => m.SearchPage),
  },
  {
    path: 'favorites',
    loadComponent: () => import('../favorites/favorites.page').then((m) => m.FavoritesPage),
  },
  {
    path: 'teams',
    loadComponent: () => import('../teams/teams.page').then((m) => m.TeamsPage),
  },
  {
    path: 'teams/:id',
    loadComponent: () => import('../teams/team-detail/team-detail.component').then((m) => m.TeamDetailComponent),
  },
  {
    path: 'admin',
    loadComponent: () => import('../admin/admin.page').then((m) => m.AdminPage),
    canActivate: [adminGuard],
  },
  {
    path: 'player/:id',
    loadComponent: () => import('../player-detail/player-detail.component').then((m) => m.PlayerDetailComponent),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
