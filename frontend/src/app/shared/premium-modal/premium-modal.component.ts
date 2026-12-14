import { ChangeDetectionStrategy, Component, computed, effect, inject, input, output, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';
import { environment } from '../../../environments/environment';
import { AnalyticsService } from '../../services/analytics.service';
import { AuthService } from '../../services/auth.service';

type Regiao = 'BR' | 'US' | 'ES';

const REGIAO_POR_IDIOMA: Record<string, Regiao> = { pt: 'BR', en: 'US', es: 'ES' };

const PRECO_POR_REGIAO: Record<Regiao, { exibicao: string; moeda: string; valor: number }> = {
  BR: { exibicao: 'R$ 50,00', moeda: 'BRL', valor: 50.0 },
  US: { exibicao: '$ 9.99 USD', moeda: 'USD', valor: 9.99 },
  ES: { exibicao: '€ 9.99 EUR', moeda: 'EUR', valor: 9.99 },
};

@Component({
  selector: 'app-premium-modal',
  templateUrl: './premium-modal.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe],
})
export class PremiumModalComponent {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly translateService = inject(TranslateService);
  private readonly analyticsService = inject(AnalyticsService);
  readonly authService = inject(AuthService);

  readonly aberto = input(false);
  readonly fechar = output<void>();

  readonly processando = signal(false);
  readonly verificando = signal(false);
  readonly erro = signal<string | null>(null);
  readonly statusMensagem = signal<'sucesso' | 'pendente' | null>(null);
  readonly aguardandoConfirmacao = signal(false);

  // Região de precificação deduzida do idioma ativo (pt→BR, en→US, es→ES)
  readonly regiao = computed<Regiao>(() => REGIAO_POR_IDIOMA[this.translateService.currentLang() ?? 'pt'] ?? 'BR');
  readonly preco = computed(() => PRECO_POR_REGIAO[this.regiao()]);
  readonly chaveDescricaoPreco = computed(() => `PREMIUM.PRECO_DESC_${this.regiao()}`);

  constructor() {
    effect(() => {
      if (this.aberto()) {
        this.analyticsService.logPremiumModalOpen(this.translateService.currentLang() ?? 'pt');
      }
    });
  }

  fecharModal(): void {
    this.erro.set(null);
    this.statusMensagem.set(null);
    this.aguardandoConfirmacao.set(false);
    this.fechar.emit();
  }

  async iniciarCheckout(): Promise<void> {
    if (!this.authService.isAuthenticated()) {
      this.fechar.emit();
      this.router.navigate(['/login'], { queryParams: { premium: '1' } });
      return;
    }

    this.erro.set(null);
    this.processando.set(true);

    const regiao = this.regiao();
    const { moeda, valor } = this.preco();
    const metodo = regiao === 'BR' ? 'mercadopago' : 'international';

    // Abre a aba em branco de forma síncrona ao clique — evita bloqueio de pop-up do navegador
    // (abrir após o await da chamada HTTP não conta como gesto direto do usuário)
    const abaCheckout = window.open('', '_blank');

    try {
      const resposta = await firstValueFrom(
        this.http.post<{ init_point: string }>(`${environment.apiUrl}/payments/create-preference`, { region: regiao }),
      );
      this.analyticsService.logCheckoutInitiated(metodo, moeda, valor);
      if (abaCheckout) {
        abaCheckout.location.href = resposta.init_point;
      } else {
        window.open(resposta.init_point, '_blank');
      }
      this.aguardandoConfirmacao.set(true);
    } catch (erro) {
      abaCheckout?.close();
      console.error('[PremiumModalComponent] Erro ao criar preferência:', erro);
      this.erro.set('PREMIUM.ERRO');
    } finally {
      this.processando.set(false);
    }
  }

  async atualizarStatus(): Promise<void> {
    this.verificando.set(true);
    this.erro.set(null);

    try {
      const resposta = await firstValueFrom(
        this.http.get<{ isPremium: boolean }>(`${environment.apiUrl}/payments/status`),
      );

      if (resposta.isPremium) {
        await this.authService.refreshPremiumStatus();
        this.statusMensagem.set('sucesso');
        setTimeout(() => this.fecharModal(), 2000);
      } else {
        this.statusMensagem.set('pendente');
      }
    } catch (erro) {
      console.error('[PremiumModalComponent] Erro ao verificar status:', erro);
      this.erro.set('PREMIUM.ERRO');
    } finally {
      this.verificando.set(false);
    }
  }
}
