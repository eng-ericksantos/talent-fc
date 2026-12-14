import { Injectable, effect, inject } from '@angular/core';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';

const ID_SCRIPT_ADSENSE = 'talentfc-adsbygoogle-script';

@Injectable({ providedIn: 'root' })
export class AdsenseService {
  private readonly authService = inject(AuthService);

  constructor() {
    // Reage a mudanças de isPremium: injeta o script apenas para usuários gratuitos em produção
    effect(() => {
      const ehPremium = this.authService.isPremium();
      if (!environment.production || ehPremium) {
        this.removerScript();
        return;
      }
      this.injetarScript();
    });
  }

  private injetarScript(): void {
    if (document.getElementById(ID_SCRIPT_ADSENSE)) return;

    const script = document.createElement('script');
    script.id = ID_SCRIPT_ADSENSE;
    script.async = true;
    script.crossOrigin = 'anonymous';
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${environment.adsenseClientId}`;
    document.head.appendChild(script);
  }

  private removerScript(): void {
    document.getElementById(ID_SCRIPT_ADSENSE)?.remove();
  }
}
