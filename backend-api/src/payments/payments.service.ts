import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { MercadoPagoConfig, Payment, Preference } from 'mercadopago';
import { getAuth } from 'firebase-admin/auth';
import { Purchase, PurchaseDocument } from './purchase.schema';
import { RegiaoPagamento } from './dto/create-preference.dto';

// Precificação regional — Mercado Pago Checkout Pro só opera nativamente em BRL (conta do merchant é BR);
// US/ES são cobrados em USD/EUR pelo mesmo gateway (conversão feita pelo próprio Mercado Pago/emissor do cartão).
const PRECOS_POR_REGIAO: Record<RegiaoPagamento, { valor: number; moeda: string }> = {
  BR: { valor: 50.0, moeda: 'BRL' },
  US: { valor: 9.99, moeda: 'USD' },
  ES: { valor: 9.99, moeda: 'EUR' },
};

@Injectable()
export class PaymentsService {
  private readonly logger = new Logger(PaymentsService.name);
  private readonly mpClient: MercadoPagoConfig;
  private readonly frontendUrl: string;
  private readonly backendPublicUrl: string;

  constructor(
    private readonly configService: ConfigService,
    @InjectModel(Purchase.name) private readonly purchaseModel: Model<PurchaseDocument>,
  ) {
    this.mpClient = new MercadoPagoConfig({
      accessToken: this.configService.get<string>('MERCADOPAGO_ACCESS_TOKEN', ''),
    });
    this.frontendUrl = this.configService.get<string>('FRONTEND_URL', 'https://talentfc.app');
    this.backendPublicUrl = this.configService.get<string>('BACKEND_PUBLIC_URL', 'http://localhost:3000');
  }

  async criarPreferencia(uid: string, email: string | undefined, region: RegiaoPagamento): Promise<{ init_point: string }> {
    const { valor, moeda } = PRECOS_POR_REGIAO[region];
    const preference = new Preference(this.mpClient);

    const resultado = await preference.create({
      body: {
        items: [
          {
            id: 'talentfc-pro-vitalicio',
            title: 'TalentFC PRO - Acesso Vitalício Sem Anúncios',
            quantity: 1,
            unit_price: valor,
            currency_id: moeda,
          },
        ],
        payer: email ? { email } : undefined,
        external_reference: uid,
        payment_methods: {
          installments: 12,
        },
        back_urls: {
          success: `${this.frontendUrl}/tabs/search?payment=success`,
          failure: `${this.frontendUrl}/tabs/search?payment=failure`,
          pending: `${this.frontendUrl}/tabs/search?payment=pending`,
        },
        notification_url: `${this.backendPublicUrl}/api/v1/payments/webhook`,
      },
    });

    return { init_point: resultado.init_point ?? '' };
  }

  async processarWebhook(type: string | undefined, paymentId: string | undefined): Promise<void> {
    if (type !== 'payment' || !paymentId) {
      return;
    }

    try {
      const payment = new Payment(this.mpClient);
      const pagamento = await payment.get({ id: paymentId });

      if (pagamento.status !== 'approved') {
        return;
      }

      const uid = pagamento.external_reference;
      if (!uid) {
        this.logger.warn(`[PaymentsService] Pagamento ${paymentId} aprovado sem external_reference (uid).`);
        return;
      }

      await this.concederAcessoPremium(uid);

      await this.purchaseModel.updateOne(
        { paymentId: String(pagamento.id) },
        {
          $set: {
            uid,
            paymentId: String(pagamento.id),
            amount: pagamento.transaction_amount ?? 0,
            status: pagamento.status,
          },
        },
        { upsert: true },
      );
    } catch (erro) {
      this.logger.error(`[PaymentsService] Erro ao processar webhook do pagamento ${paymentId}:`, erro);
    }
  }

  async verificarStatus(uid: string): Promise<{ isPremium: boolean }> {
    const usuarioFirebase = await getAuth().getUser(uid);
    if (usuarioFirebase.customClaims?.['premium']) {
      return { isPremium: true };
    }

    const compraAprovada = await this.purchaseModel.findOne({ uid, status: 'approved' });
    if (compraAprovada) {
      await this.concederAcessoPremium(uid, usuarioFirebase.customClaims);
      return { isPremium: true };
    }

    return { isPremium: false };
  }

  // Preserva custom claims existentes (ex: admin) ao conceder o acesso PRO
  private async concederAcessoPremium(uid: string, claimsExistentes?: Record<string, unknown>): Promise<void> {
    const claims = claimsExistentes ?? (await getAuth().getUser(uid)).customClaims;
    await getAuth().setCustomUserClaims(uid, { ...claims, premium: true });
  }
}
