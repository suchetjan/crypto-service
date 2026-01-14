import { Test, TestingModule } from '@nestjs/testing';
import { CryptoController } from './crypto.controller';
import { CryptoService } from './crypto.service';

describe('CryptoController', () => {
  let controller: CryptoController;
  let service: CryptoService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CryptoController],
      providers: [CryptoService],
    }).compile();

    controller = module.get<CryptoController>(CryptoController);
    service = module.get<CryptoService>(CryptoService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('encryptData', () => {
    it('should encrypt payload successfully', () => {
      const dto = { payload: 'test payload' };
      const result = controller.encryptData(dto);

      expect(result.successful).toBe(true);
      expect(result.error_code).toBe('');
      expect(result.data).toBeDefined();
      expect(result.data.data1).toBeDefined();
      expect(result.data.data2).toBeDefined();
    });

    it('should handle encryption error', () => {
      jest.spyOn(service, 'generateAESKey').mockImplementation(() => {
        throw new Error('Test error');
      });

      const dto = { payload: 'test payload' };
      const result = controller.encryptData(dto);

      expect(result.successful).toBe(false);
      expect(result.error_code).toBe('ENCRYPTION_ERROR');
      expect(result.data).toBeNull();
    });
  });

  describe('decryptData', () => {
    it('should decrypt data successfully', () => {
      const encryptDto = { payload: 'test payload' };
      const encryptResult = controller.encryptData(encryptDto);

      const decryptDto = {
        data1: encryptResult.data.data1,
        data2: encryptResult.data.data2,
      };
      const result = controller.decryptData(decryptDto);

      expect(result.successful).toBe(true);
      expect(result.error_code).toBe('');
      expect(result.data).toBeDefined();
      expect(result.data.payload).toBe('test payload');
    });

    it('should handle decryption error', () => {
      const dto = { data1: 'invalid', data2: 'invalid' };
      const result = controller.decryptData(dto);

      expect(result.successful).toBe(false);
      expect(result.error_code).toBe('DECRYPTION_ERROR');
      expect(result.data).toBeNull();
    });
  });
});
