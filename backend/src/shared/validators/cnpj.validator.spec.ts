import { isValidCnpj, normalizeCnpj } from './cnpj.validator';

describe('CNPJ validator', () => {
  it('valida dígitos e normaliza pontuação', () => { expect(isValidCnpj('11.222.333/0001-81')).toBe(true); expect(normalizeCnpj('11.222.333/0001-81')).toBe('11222333000181'); });
  it('rejeita sequência inválida', () => { expect(isValidCnpj('11.111.111/1111-11')).toBe(false); });
});