import { IsIn, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export type RegiaoPagamento = 'BR' | 'US' | 'ES';

export class CreatePreferenceDto {
  @IsNotEmpty({ message: 'region não pode ser vazio' })
  @IsIn(['BR', 'US', 'ES'], { message: 'region deve ser BR, US ou ES' })
  @ApiProperty({ description: 'Região do usuário para precificação regional', enum: ['BR', 'US', 'ES'] })
  region: RegiaoPagamento;
}
