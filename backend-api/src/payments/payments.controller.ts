import { Body, Controller, Get, Post, Query, Req, UnauthorizedException, UseGuards } from '@nestjs/common';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ConfigService } from '@nestjs/config';
import { DecodedIdToken } from 'firebase-admin/auth';
import { InvalidWebhookSignatureError, WebhookSignatureValidator } from 'mercadopago';
import { FirebaseAuthGuard } from '../admin/firebase-auth.guard';
import { CreatePreferenceDto } from './dto/create-preference.dto';
import { PaymentsService } from './payments.service';

interface RequestComUsuario extends Request {
  usuario: DecodedIdToken;
}

@ApiTags('Payments')
@Controller('payments')
export class PaymentsController {
  constructor(
    private readonly paymentsService: PaymentsService,
    private readonly configService: ConfigService,
  ) {}

  @Post('create-preference')
  @UseGuards(FirebaseAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Criar preferência de pagamento (Mercado Pago Checkout Pro)',
    description: 'Gera o init_point do Checkout Pro para a compra vitalícia do TalentFC PRO.',
  })
  @ApiResponse({ status: 201, description: 'Preferência criada com sucesso.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  async criarPreferencia(@Req() req: RequestComUsuario, @Body() dto: CreatePreferenceDto) {
    const { uid, email } = req.usuario;
    return this.paymentsService.criarPreferencia(uid, email, dto.region);
  }

  @Post('webhook')
  @ApiOperation({
    summary: 'Webhook público do Mercado Pago',
    description: 'Recebe notificações de pagamento e concede acesso PRO quando aprovado.',
  })
  @ApiResponse({ status: 200, description: 'Notificação recebida.' })
  @ApiResponse({ status: 401, description: 'Assinatura do webhook inválida.' })
  async webhook(
    @Req() req: Request,
    @Body() body: Record<string, any>,
    @Query() query: Record<string, any>,
  ) {
    // Mercado Pago envia o tipo/id tanto no corpo (webhooks v2) quanto na query (IPN legado)
    const type = body?.type ?? body?.topic ?? query?.type ?? query?.topic;
    const paymentId = body?.data?.id ?? query?.['data.id'] ?? query?.id;

    this.validarAssinatura(req, query, paymentId);

    await this.paymentsService.processarWebhook(type, paymentId ? String(paymentId) : undefined);
    return { recebido: true };
  }

  // Valida o header x-signature contra o segredo configurado — evita que qualquer requisição externa
  // force o backend a consultar a API do Mercado Pago sem ser uma notificação legítima.
  // Sem MERCADOPAGO_WEBHOOK_SECRET configurado, a validação é pulada (útil em sandbox/dev).
  private validarAssinatura(req: Request, query: Record<string, any>, paymentId: unknown): void {
    const segredo = this.configService.get<string>('MERCADOPAGO_WEBHOOK_SECRET', '');
    if (!segredo) return;

    const headers = (req as unknown as { headers: Record<string, string | string[] | undefined> }).headers;

    try {
      WebhookSignatureValidator.validate({
        xSignature: headers['x-signature'],
        xRequestId: headers['x-request-id'],
        dataId: query?.['data.id'] ?? (paymentId ? String(paymentId) : undefined),
        secret: segredo,
        toleranceSeconds: 300,
      });
    } catch (erro) {
      if (erro instanceof InvalidWebhookSignatureError) {
        throw new UnauthorizedException('Assinatura do webhook inválida.');
      }
      throw erro;
    }
  }

  @Get('status')
  @UseGuards(FirebaseAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({
    summary: 'Verificar status PRO do usuário',
    description: 'Checa Firebase/MongoDB por uma compra aprovada e sincroniza a claim premium se necessário.',
  })
  @ApiResponse({ status: 200, description: 'Status retornado.' })
  @ApiResponse({ status: 401, description: 'Não autenticado.' })
  async status(@Req() req: RequestComUsuario) {
    return this.paymentsService.verificarStatus(req.usuario.uid);
  }
}
