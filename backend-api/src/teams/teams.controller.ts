import { Controller, Get, Param, Query, Res } from '@nestjs/common';
import { UseInterceptors } from '@nestjs/common';
import { CacheInterceptor } from '@nestjs/cache-manager';
import { ApiOperation, ApiParam, ApiQuery, ApiResponse, ApiTags } from '@nestjs/swagger';
import type { FastifyReply } from 'fastify';
import { TeamsService, PaginatedResponse } from './teams.service';
import { Team } from './team.interface';
import { CorsProxyInterceptor } from '../common/interceptors/cors-proxy.interceptor';

@ApiTags('Teams')
@Controller('teams')
export class TeamsController {
  constructor(private readonly teamsService: TeamsService) {}

  @Get('proxy-logo')
  @UseInterceptors(CorsProxyInterceptor)
  @ApiOperation({
    summary: 'Proxy de logos de equipas',
    description:
      'Repassa a requisição da logo da equipa forjando User-Agent para ' +
      'contornar a proteção de hotlinking do CDN.',
  })
  @ApiQuery({ name: 'id', required: true, description: 'ID numérico da equipa no SoFIFA' })
  @ApiResponse({ status: 200, description: 'Binário da imagem com Content-Type original.' })
  @ApiResponse({ status: 404, description: 'Logo não encontrada no CDN.' })
  async proxyLogo(@Query('id') teamId: string, @Res() res: FastifyReply): Promise<void> {
    const { buffer, contentType } = await this.teamsService.buscarLogoProxy(teamId);
    res.type(contentType).header('Cache-Control', 'public, max-age=604800').send(buffer);
  }

  @Get()
  @UseInterceptors(CacheInterceptor)
  @ApiOperation({
    summary: 'Listar todas as equipas',
    description:
      'Retorna uma lista paginada de equipas para inspiração em Modo Carreira. ' +
      'Inclui logótipos, histórias, ídolos e sugestões de reconstrução.',
  })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Número da página (padrão: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Itens por página (padrão: 10)',
  })
  @ApiResponse({
    status: 200,
    description: 'Objeto paginado { data, total, page, totalPages }.',
  })
  findAll(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ): PaginatedResponse<Team> {
    const pageNum = page ? parseInt(page, 10) : 1;
    const limitNum = limit ? parseInt(limit, 10) : 10;
    return this.teamsService.findAll(pageNum, limitNum);
  }

  @Get(':id')
  @UseInterceptors(CacheInterceptor)
  @ApiOperation({
    summary: 'Obter detalhes de uma equipa',
    description:
      'Retorna os detalhes completos de uma equipa específica, incluindo história, ' +
      'ídolo histórico e sugestões realistas de contratação para rebuild.',
  })
  @ApiParam({
    name: 'id',
    required: true,
    description: 'ID único da equipa',
  })
  @ApiResponse({
    status: 200,
    description: 'Objeto Team com detalhes completos.',
  })
  @ApiResponse({
    status: 404,
    description: 'Equipa não encontrada.',
  })
  findById(@Param('id') id: string): Team {
    return this.teamsService.findById(id);
  }
}
