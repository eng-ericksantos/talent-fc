import { Component, inject } from '@angular/core';
import { IonApp, IonRouterOutlet } from '@ionic/angular/standalone';
import { TranslatePipe } from '@ngx-translate/core';
import { AdsenseService } from './services/adsense.service';
import { PwaInstalacaoService } from './services/pwa-instalacao.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonApp, IonRouterOutlet, TranslatePipe],
})
export class AppComponent {
  readonly pwaInstalacao = inject(PwaInstalacaoService);

  // Injetado apenas para ativar o effect que injeta/remove o script do AdSense conforme isPremium
  private readonly adsenseService = inject(AdsenseService);
}

