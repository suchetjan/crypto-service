import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { CryptoService } from './crypto.service';
import { EncryptRequestDto, EncryptResponseDto } from './dto/encrypt.dto';
import { DecryptRequestDto, DecryptResponseDto } from './dto/decrypt.dto';

@ApiTags('crypto')
@Controller()
export class CryptoController {
  constructor(private readonly cryptoService: CryptoService) {}

  @Post('get-encrypt-data')
  @ApiOperation({ summary: 'Encrypt payload with AES and RSA' })
  @ApiResponse({ status: 200, description: 'Successfully encrypted', type: EncryptResponseDto })
  encryptData(@Body() dto: EncryptRequestDto): EncryptResponseDto {
    try {
      const aesKey = this.cryptoService.generateAESKey();
      const data2 = this.cryptoService.encryptWithAES(dto.payload, aesKey);
      const data1 = this.cryptoService.encryptWithPrivateKey(aesKey);

      return {
        successful: true,
        error_code: '',
        data: { data1, data2 },
      };
    } catch (error) {
      return {
        successful: false,
        error_code: 'ENCRYPTION_ERROR',
        data: null,
      };
    }
  }

  @Post('get-decrypt-data')
  @ApiOperation({ summary: 'Decrypt data with RSA and AES' })
  @ApiResponse({ status: 200, description: 'Successfully decrypted', type: DecryptResponseDto })
  decryptData(@Body() dto: DecryptRequestDto): DecryptResponseDto {
    try {
      const aesKey = this.cryptoService.decryptWithPublicKey(dto.data1);
      const payload = this.cryptoService.decryptWithAES(dto.data2, aesKey);

      return {
        successful: true,
        error_code: '',
        data: { payload },
      };
    } catch (error) {
      return {
        successful: false,
        error_code: 'DECRYPTION_ERROR',
        data: null,
      };
    }
  }
}
