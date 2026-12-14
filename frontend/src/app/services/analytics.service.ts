import { Injectable } from '@angular/core';
import { Analytics, getAnalytics, isSupported, logEvent, setUserId, setUserProperties } from '@angular/fire/analytics';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private analytics: Analytics | null = null;

  // Promise de inicialização — evita disparar eventos antes da checagem de isSupported() resolver
  private readonly pronto: Promise<void>;

  constructor() {
    this.pronto = this.inicializar();
  }

  private async inicializar(): Promise<void> {
    try {
      // isSupported() retorna false em SSR, testes (Karma/Jasmine) e navegadores sem IndexedDB
      const suportado = await isSupported();
      if (suportado) {
        this.analytics = getAnalytics();
      }
    } catch (erro) {
      console.warn('[AnalyticsService] Firebase Analytics indisponível neste ambiente:', erro);
    }
  }

  private async disparar(nomeEvento: string, parametros?: Record<string, unknown>): Promise<void> {
    await this.pronto;
    if (!this.analytics) return;
    logEvent(this.analytics, nomeEvento, parametros);
  }

  logPlayerSearch(
    searchTerm: string,
    filters: { maxAge?: number; minPot?: number; position?: string },
  ): void {
    void this.disparar('search_player', {
      search_term: searchTerm,
      max_age: filters.maxAge,
      min_pot: filters.minPot,
      position: filters.position,
    });
  }

  logFavoriteToggle(eaPlayerId: number, playerName: string, action: 'add' | 'remove'): void {
    void this.disparar('toggle_favorite', {
      ea_player_id: eaPlayerId,
      player_name: playerName,
      action,
    });
  }

  logTeamView(teamId: number, teamName: string): void {
    void this.disparar('view_career_team', {
      team_id: teamId,
      team_name: teamName,
    });
  }

  logPremiumModalOpen(currentLang: string): void {
    void this.disparar('open_premium_modal', {
      current_lang: currentLang,
    });
  }

  logCheckoutInitiated(method: 'mercadopago' | 'international', currency: string, amount: number): void {
    void this.disparar('begin_checkout', {
      payment_method: method,
      currency,
      value: amount,
    });
  }

  // Segmenta usuários free vs. premium no painel do Firebase (Audiences/Analytics)
  async setUserIdentity(uid: string | null, isPremium: boolean): Promise<void> {
    await this.pronto;
    if (!this.analytics) return;
    setUserId(this.analytics, uid);
    setUserProperties(this.analytics, { is_premium: isPremium ? 'true' : 'false' });
  }
}
