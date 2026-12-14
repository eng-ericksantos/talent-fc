import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { IonIcon } from '@ionic/angular/standalone';
import { TranslatePipe } from '@ngx-translate/core';
import { addIcons } from 'ionicons';
import { heartOutline, homeOutline, peopleOutline, searchOutline, settingsOutline } from 'ionicons/icons';
import { AuthService } from '../services/auth.service';
import { PwaInstalacaoService } from '../services/pwa-instalacao.service';
import { AdBannerComponent } from '../shared/ad-banner/ad-banner.component';
import { LanguageSelectorComponent } from '../shared/language-selector/language-selector.component';
import { PremiumModalComponent } from '../shared/premium-modal/premium-modal.component';

@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    IonIcon,
    TranslatePipe,
    LanguageSelectorComponent,
    PremiumModalComponent,
    AdBannerComponent,
  ],
})
export class TabsComponent {
  readonly authService = inject(AuthService);
  readonly pwaInstalacao = inject(PwaInstalacaoService);

  readonly premiumModalAberto = signal(false);
  readonly mostrarPassosIos = signal(false);

  constructor() {
    addIcons({ homeOutline, searchOutline, heartOutline, peopleOutline, settingsOutline });
  }

  // No Android/Desktop dispara o prompt nativo; no iOS Safari exibe o passo a passo manual
  readonly clicarInstalar = () => {
    if (this.pwaInstalacao.podeInstalar()) {
      this.pwaInstalacao.instalar();
    } else if (this.pwaInstalacao.ehIosNavegador()) {
      this.mostrarPassosIos.set(true);
    }
  };
}
