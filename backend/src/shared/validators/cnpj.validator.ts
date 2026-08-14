import { registerDecorator, ValidationArguments, ValidationOptions } from 'class-validator';

export function IsCnpj(validationOptions?: ValidationOptions) {
  return (target: object, propertyKey: string) => registerDecorator({ name: 'isCnpj', target: target.constructor, propertyName: propertyKey, options: validationOptions, validator: { validate: (value: string) => isValidCnpj(value), defaultMessage: () => 'CNPJ inválido' } });
}

export function normalizeCnpj(value: string) { return value.replace(/\D/g, ''); }

export function isValidCnpj(value: string) {
  const cnpj = normalizeCnpj(value || '');
  if (cnpj.length !== 14 || /^(\d)\1+$/.test(cnpj)) return false;
  const calculate = (length: number) => { let sum = 0; let factor = length - 7; for (let index = 0; index < length; index++) { sum += Number(cnpj[index]) * factor--; if (factor < 2) factor = 9; } const digit = (sum % 11 < 2) ? 0 : 11 - (sum % 11); return digit; };
  return calculate(12) === Number(cnpj[12]) && calculate(13) === Number(cnpj[13]);
}