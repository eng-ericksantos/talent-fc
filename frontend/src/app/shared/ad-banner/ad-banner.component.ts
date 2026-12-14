declare global {
  interface Window {
    adsbygoogle: unknown[];
  }
}

import { AfterViewInit, ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-ad-banner',
  templateUrl: './ad-banner.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdBannerComponent implements AfterViewInit {
  readonly authService = inject(AuthService);
  readonly clientId = environment.adsenseClientId;
  readonly slotId = environment.adsenseSlotId;
  readonly ativo = environment.production;

  ngAfterViewInit(): void {
    if (!this.ativo || this.authService.isPremium()) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (erro) {
      console.warn('[AdBannerComponent] Falha ao inicializar anúncio:', erro);
    }
  }
}
