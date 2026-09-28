import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class TeamsService {
  constructor() {}

  /**
   * Gera a URL do proxy de logo da equipa
   * @param teamId ID da equipa no SoFIFA
   * @returns URL do proxy local
   */
  getTeamLogoUrl(teamId: string): string {
    return `${environment.apiUrl}/teams/proxy-logo?id=${teamId}`;
  }
}
