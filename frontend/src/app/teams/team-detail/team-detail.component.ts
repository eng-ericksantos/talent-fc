import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
import { TranslatePipe } from '@ngx-translate/core';
import { AnalyticsService } from '../../services/analytics.service';
import { TeamsService } from '../teams.service';

interface TransferTarget {
  playerName: string;
  position: string;
  reason: string;
}

interface Team {
  id: string;
  name: string;
  logoUrl: string;
  idol: string;
  titles: string[];
  rebuildSummary: string;
  transferTargets: TransferTarget[];
}

@Component({
  selector: 'app-team-detail',
  standalone: true,
  imports: [CommonModule, TranslatePipe],
  templateUrl: './team-detail.component.html',
})
export class TeamDetailComponent implements OnInit {
  readonly team = signal<Team | null>(null);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly imageError = signal(false);

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private http: HttpClient,
    private teamsService: TeamsService,
    private analyticsService: AnalyticsService,
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const teamId = params['id'];
      if (teamId) {
        this.loadTeamDetails(teamId);
      }
    });
  }

  private loadTeamDetails(id: string): void {
    this.loading.set(true);
    this.error.set(null);
    this.imageError.set(false);

    this.http.get<Team>(`${environment.apiUrl}/teams/${id}`).subscribe({
      next: (response) => {
        // Substitui URL de logo para usar o proxy local
        const teamWithProxyLogo = {
          ...response,
          logoUrl: this.teamsService.getTeamLogoUrl(response.id)
        };
        this.team.set(teamWithProxyLogo);
        this.loading.set(false);
        this.analyticsService.logTeamView(Number(response.id), response.name);
      },
      error: (err) => {
        console.error('Erro ao carregar detalhes da equipa:', err);
        this.error.set('Erro ao carregar detalhes. Tente novamente.');
        this.loading.set(false);
      },
    });
  }

  onImageError(): void {
    this.imageError.set(true);
  }

  goBack(): void {
    this.router.navigate(['/tabs/teams']);
  }
}
