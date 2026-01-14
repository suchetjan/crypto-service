import { Test, TestingModule } from '@nestjs/testing';
import { CryptoService } from './crypto.service';

describe('CryptoService', () => {
  let service: CryptoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CryptoService],
    }).compile();

    service = module.get<CryptoService>(CryptoService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should generate AES key', () => {
    const key = service.generateAESKey();
    expect(key).toBeDefined();
    expect(key.length).toBe(64);
  });

  it('should encrypt and decrypt with AES', () => {
    const data = 'test data';
    const key = service.generateAESKey();
    const encrypted = service.encryptWithAES(data, key);
    const decrypted = service.decryptWithAES(encrypted, key);
    expect(decrypted).toBe(data);
  });

  it('should encrypt with private key and decrypt with public key', () => {
    const data = 'test key';
    const encrypted = service.encryptWithPrivateKey(data);
    const decrypted = service.decryptWithPublicKey(encrypted);
    expect(decrypted).toBe(data);
  });
});
