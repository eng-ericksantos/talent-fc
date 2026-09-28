import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { Team, TransferTarget } from './team.interface';
import { TEAMS_DATA } from './teams.data';

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}

export interface LogoProxy {
  buffer: Buffer;
  contentType: string;
}

// Cadeia de CDNs para logos de equipas (fallback se um falhar)
const LOGO_CDN_URLS: ((teamId: string) => string)[] = [
  // Primeira tentativa: 240px
  (teamId) => `https://cdn.sofifa.net/teams/${teamId}/240.png`,
  // Fallback: 200px
  (teamId) => `https://cdn.sofifa.net/teams/${teamId}/200.png`,
  // Fallback: 140px
  (teamId) => `https://cdn.sofifa.net/teams/${teamId}/140.png`,
  // Último fallback: 64px
  (teamId) => `https://cdn.sofifa.net/teams/${teamId}/64.png`,
];

const USER_AGENT_DISFARCADO =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

@Injectable()
export class TeamsService {
  private readonly teams: Team[] = TEAMS_DATA;

  findAll(page: number = 1, limit: number = 10): PaginatedResponse<Team> {
    const totalTeams = this.teams.length;
    const totalPages = Math.ceil(totalTeams / limit);
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;

    const paginatedTeams = this.teams.slice(startIndex, endIndex);

    return {
      data: paginatedTeams,
      total: totalTeams,
      page,
      totalPages,
    };
  }

  findById(id: string): Team {
    const team = this.teams.find((t) => t.id === id);
    if (!team) {
      throw new NotFoundException(`Equipa com ID ${id} não encontrada.`);
    }
    return team;
  }

  async buscarLogoProxy(teamId: string): Promise<LogoProxy> {
    // Apenas dígitos — evita injeção de host/caminho arbitrário na URL do CDN
    if (!/^\d+$/.test(teamId)) {
      throw new BadRequestException('teamId inválido.');
    }

    const headers = {
      'User-Agent': USER_AGENT_DISFARCADO,
      'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8',
      'Accept-Encoding': 'gzip, deflate, br',
      'Accept-Language': 'pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7',
      'Cache-Control': 'no-cache',
      'Pragma': 'no-cache',
      'Referer': 'https://sofifa.com/',
      'Origin': 'https://sofifa.com',
      'Sec-Fetch-Dest': 'image',
      'Sec-Fetch-Mode': 'no-cors',
      'Sec-Fetch-Site': 'same-site',
    };

    for (const construirUrl of LOGO_CDN_URLS) {
      try {
        const url = construirUrl(teamId);
        const response = await fetch(url, {
          headers,
        });

        if (response.ok && response.status === 200) {
          const buffer = Buffer.from(await response.arrayBuffer());
          const contentType = response.headers.get('content-type') ?? 'image/png';
          
          // Valida se recebeu dados válidos
          if (buffer.length > 0) {
            return { buffer, contentType };
          }
        }
      } catch (error) {
        // Continua para próximo CDN em caso de erro
        console.warn(`Falha ao carregar logo do time ${teamId}`, error);
        continue;
      }
    }

    throw new NotFoundException(`Logo da equipa ${teamId} não encontrada em nenhum CDN da cadeia de fallback.`);
  }
}
