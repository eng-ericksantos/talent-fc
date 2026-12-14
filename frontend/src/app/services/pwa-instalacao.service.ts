import { Injectable, computed, signal } from '@angular/core';

// Evento não padronizado (ainda sem tipos oficiais no lib.dom.d.ts)
interface BeforeInstallPromptEvent extends Event {
  readonly userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
  prompt(): Promise<void>;
}

const CHAVE_DICA_DISPENSADA = 'talentfc_pwa_dica_dispensada';

@Injectable({ providedIn: 'root' })
export class PwaInstalacaoService {
  private eventoInstalacao: BeforeInstallPromptEvent | null = null;

  readonly podeInstalar = signal(false);
  readonly ehIosNavegador = signal(false);
  readonly jaInstalado = signal(false);
  private readonly dicaDispensada = signal(localStorage.getItem(CHAVE_DICA_DISPENSADA) === '1');

  // Exibe a dica apenas se o app ainda roda no navegador e o usuário não a dispensou antes
  readonly exibirDica = computed(
    () => !this.jaInstalado() && (this.podeInstalar() || this.ehIosNavegador()) && !this.dicaDispensada(),
  );

  constructor() {
    this.detectarPlataforma();
    this.escutarEventoInstalacao();
  }

  private detectarPlataforma(): void {
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as unknown as { standalone?: boolean }).standalone === true;
    this.jaInstalado.set(standalone);

    const ehIos = /iphone|ipad|ipod/i.test(window.navigator.userAgent);
    this.ehIosNavegador.set(ehIos && !standalone);
  }

  private escutarEventoInstalacao(): void {
    window.addEventListener('beforeinstallprompt', (evento: Event) => {
      evento.preventDefault();
      this.eventoInstalacao = evento as BeforeInstallPromptEvent;
      this.podeInstalar.set(true);
    });

    window.addEventListener('appinstalled', () => {
      this.jaInstalado.set(true);
      this.podeInstalar.set(false);
      this.eventoInstalacao = null;
    });
  }

  async instalar(): Promise<void> {
    if (!this.eventoInstalacao) return;
    await this.eventoInstalacao.prompt();
    await this.eventoInstalacao.userChoice;
    this.eventoInstalacao = null;
    this.podeInstalar.set(false);
  }

  dispensarDica(): void {
    localStorage.setItem(CHAVE_DICA_DISPENSADA, '1');
    this.dicaDispensada.set(true);
  }
}
