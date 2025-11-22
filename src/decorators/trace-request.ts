type AsyncMethod = (...args: unknown[]) => Promise<unknown>;

/**
 * Decorator simples para rastrear chamadas do cliente Magalu.
 * Mantém a lógica encapsulada e fornece logs padronizados quando `DEBUG_TRACE_REQUESTS` estiver ativo.
 */
export function TraceRequest() {
  return function (
    _target: object,
    propertyKey: string,
    descriptor: TypedPropertyDescriptor<AsyncMethod>
  ) {
    const original = descriptor.value!;

    descriptor.value = async function (...args: Parameters<AsyncMethod>) {
      if (process.env.DEBUG_TRACE_REQUESTS === 'true') {
        console.debug(`[TraceRequest] ${propertyKey} ->`, args[0]);
      }
      const result = await original.apply(this, args);
      if (process.env.DEBUG_TRACE_REQUESTS === 'true') {
        console.debug(`[TraceRequest] ${propertyKey} <- ok`);
      }
      return result;
    };
  };
}

