import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { TranslatePipe } from '@ngx-translate/core';
import { TeamsService } from './teams.service';

interface Team {
  id: string;
  name: string;
  logoUrl: string;
  idol: string;
  titles: string[];
  rebuildSummary: string;
  transferTargets: TransferTarget[];
}

interface TransferTarget {
  playerName: string;
  position: string;
  reason: string;
}

interface PaginatedResponse {
  data: Team[];
  total: number;
  page: number;
  totalPages: number;
}

@Component({
  selector: 'app-teams',
  standalone: true,
  imports: [CommonModule, RouterLink, TranslatePipe],
  templateUrl: './teams.page.html',
})
export class TeamsPage implements OnInit {
  readonly teams = signal<Team[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly failedImages = signal<Set<string>>(new Set());

  constructor(
    private http: HttpClient,
    private teamsService: TeamsService
  ) {}

  ngOnInit() {
    this.loadTeams();
  }

  loadTeams(): void {
    this.loading.set(true);
    this.error.set(null);

    this.http
      .get<PaginatedResponse>(`${environment.apiUrl}/teams?page=1&limit=50`)
      .subscribe({
        next: (response) => {
          // Substitui URLs de logo para usar o proxy local
          const teamsWithProxyLogos = response.data.map(team => ({
            ...team,
            logoUrl: this.teamsService.getTeamLogoUrl(team.id)
          }));
          this.teams.set(teamsWithProxyLogos);
          this.loading.set(false);
        },
        error: (err) => {
          console.error('Erro ao carregar equipas:', err);
          this.error.set('Erro ao carregar equipas. Tente novamente.');
          this.loading.set(false);
        },
      });
  }

  onImageError(teamId: string): void {
    const failed = new Set(this.failedImages());
    failed.add(teamId);
    this.failedImages.set(failed);
  }

  hasImageFailed(teamId: string): boolean {
    return this.failedImages().has(teamId);
  }
}
