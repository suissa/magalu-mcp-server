import { Brand, STAMP } from '../../../semantic/shim.js';

export type MagaluQuestionId = Brand<string, 'magalu.question.id'>;

export const MagaluQuestionId = (() => {
  const f = STAMP<'magalu.question.id'>();

  const of = (value: unknown): MagaluQuestionId => {
    const id = String(value).trim();
    if (!id.length) {
      throw new TypeError('Question ID inválido');
    }
    return f.of(id);
  };

  const un = (value: MagaluQuestionId): string => f.un(value);

  const make = (value: string): MagaluQuestionId => of(value);

  return { of, un, make };
})();

