import { Brand, STAMP } from '../../../semantic/shim.js';

export type MagaluLimit = Brand<number, 'magalu.pagination.limit'>;

const MAX_LIMIT = 200;

export const MagaluLimit = (() => {
  const f = STAMP<'magalu.pagination.limit'>();

  const of = (value: unknown): MagaluLimit => {
    const n = Number(value);
    if (!Number.isInteger(n) || n < 1 || n > MAX_LIMIT) {
      throw new TypeError(`Limit deve ser inteiro entre 1 e ${MAX_LIMIT}`);
    }
    return f.of(n);
  };

  const un = (value: MagaluLimit): number => f.un(value);

  const clamp = (value: MagaluLimit): MagaluLimit =>
    of(Math.max(1, Math.min(MAX_LIMIT, un(value))));

  const make = (value: number): MagaluLimit => of(value);

  return { of, un, clamp, make };
})();

