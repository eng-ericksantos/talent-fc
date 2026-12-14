import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class TeamsService {
  constructor() {}

  /**
   * Gera a URL da logo da equipa, servida como asset local
   * (os IDs antigos do SoFIFA apontavam para escudos de outros clubes)
   * @param teamId ID interno da equipa
   */
  getTeamLogoUrl(teamId: string): string {
    return `/assets/teams/${teamId}.png`;
  }
}
