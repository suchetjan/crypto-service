import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class EncryptRequestDto {
  @ApiProperty({ description: 'Payload to encrypt', minLength: 0, maxLength: 2000 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  payload: string;
}

export class EncryptResponseDto {
  @ApiProperty()
  successful: boolean;

  @ApiProperty()
  error_code: string;

  @ApiProperty({ nullable: true })
  data: { data1: string; data2: string } | null;
}
