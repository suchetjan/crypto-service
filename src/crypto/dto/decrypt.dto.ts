import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty } from 'class-validator';

export class DecryptRequestDto {
  @ApiProperty({ description: 'Encrypted AES key' })
  @IsString()
  @IsNotEmpty()
  data1: string;

  @ApiProperty({ description: 'Encrypted payload' })
  @IsString()
  @IsNotEmpty()
  data2: string;
}

export class DecryptResponseDto {
  @ApiProperty()
  successful: boolean;

  @ApiProperty()
  error_code: string;

  @ApiProperty({ nullable: true })
  data: { payload: string } | null;
}
