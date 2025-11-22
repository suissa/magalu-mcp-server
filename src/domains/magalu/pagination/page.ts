import { Brand, STAMP } from '../../../semantic/shim.js';

export type MagaluPage = Brand<number, 'magalu.pagination.page'>;

export const MagaluPage = (() => {
  const f = STAMP<'magalu.pagination.page'>();

  const of = (value: unknown): MagaluPage => {
    const n = Number(value);
    if (!Number.isInteger(n) || n < 1) {
      throw new TypeError('Página deve ser inteiro >= 1');
    }
    return f.of(n);
  };

  const un = (value: MagaluPage): number => f.un(value);

  const next = (value: MagaluPage): MagaluPage => of(un(value) + 1);

  const make = (value: number): MagaluPage => of(value);

  return { of, un, next, make };
})();

