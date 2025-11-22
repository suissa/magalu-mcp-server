import { Brand, STAMP } from '../../../semantic/shim.js';

export type MagaluMessageBody = Brand<string, 'magalu.message.body'>;

export const MagaluMessageBody = (() => {
  const f = STAMP<'magalu.message.body'>();
  const minLength = 1;
  const maxLength = 2000;

  const of = (value: unknown): MagaluMessageBody => {
    const text = String(value).trim();
    if (text.length < minLength || text.length > maxLength) {
      throw new TypeError('Mensagem deve ter entre 1 e 2000 caracteres');
    }
    return f.of(text);
  };

  const un = (value: MagaluMessageBody): string => f.un(value);

  const make = (value: string): MagaluMessageBody => of(value);

  return { of, un, make };
})();

