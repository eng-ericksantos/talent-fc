import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import type { FastifyReply } from 'fastify';

@Injectable()
export class CorsProxyInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const response = context.switchToHttp().getResponse<FastifyReply>();

    return next.handle().pipe(
      tap(() => {
        // Remover headers restritivos de segurança para endpoints de proxy
        response.raw.removeHeader('Content-Security-Policy');
        response.raw.removeHeader('Cross-Origin-Resource-Policy');
        response.raw.removeHeader('Cross-Origin-Opener-Policy');

        // Adicionar headers de CORS e cache
        response.raw.setHeader('Access-Control-Allow-Origin', '*');
        response.raw.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
        response.raw.setHeader('Cross-Origin-Resource-Policy', 'cross-origin');
      }),
    );
  }
}
