import { Brand, STAMP } from '../../../semantic/shim.js';

export type MagaluConversationId = Brand<string, 'magalu.conversation.id'>;

export const MagaluConversationId = (() => {
  const f = STAMP<'magalu.conversation.id'>();

  const of = (value: unknown): MagaluConversationId => {
    const id = String(value).trim();
    if (!id.length) {
      throw new TypeError('Conversation ID inválido');
    }
    return f.of(id);
  };

  const un = (value: MagaluConversationId): string => f.un(value);

  const make = (value: string): MagaluConversationId => of(value);

  return { of, un, make };
})();

