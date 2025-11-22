import { Brand, STAMP } from "./shim.js"

type AnyFn = (...args: any[]) => any

export interface ABTConfig<
  B extends string,
  TIn,
  TOut = TIn
> {
  /**
   * Marca semântica canônica, ex: "person.cpf", "whatsapp.event"
   */
  brand: B

  /**
   * Validador opcional (sincrono) que deve retornar true/false.
   * Pode ser mais restritivo que o tipo TIn.
   */
  validate?: (value: TIn) => boolean

  /**
   * Transformação opcional (normalização, trimming, lowercasing, etc.).
   * Executada ANTES da validação.
   */
  transform?: (value: TIn) => TOut

  /**
   * Esquema opcional no estilo Zod/io-ts/Yup.
   * Se presente, é usado em make/of/safe.
   * Deve ter, no mínimo, parse(value) ou safeParse(value).
   */
  schema?: {
    parse?: (value: unknown) => TOut
    safeParse?: (value: unknown) => { success: boolean; data?: TOut; error?: unknown }
  }
}

export interface ABTInstance<
  B extends string,
  TIn,
  TOut
> {
  readonly brand: B

  /**
   * Constrói um valor branded, disparando erros caso seja inválido.
   */
  of(value: TIn): Brand<TOut, B>

  /**
   * Alias semântico para of (mais amigável pra DSL de domínio).
   */
  make(value: TIn): Brand<TOut, B>

  /**
   * Remove a marca semântica.
   */
  un(value: Brand<TOut, B>): TOut

  /**
   * Apenas valida sem brand. Não joga erro, só retorna boolean.
   */
  validate(value: TIn): boolean

  /**
   * Versão segura: nunca joga erro, retorna discriminated union.
   */
  safe(
    value: TIn
  ): { ok: true; value: Brand<TOut, B> } | { ok: false; error: Error }

  /**
   * Type guard: checa se o valor *parece* ser desse brand.
   * Útil em fronteiras mais soltas (ex: dados externos).
   */
  is(value: unknown): value is Brand<TOut, B>

  /**
   * Compara valores branded pela representação interna.
   */
  equal(a: Brand<TOut, B>, b: Brand<TOut, B>): boolean
}

export function ABT<
  B extends string,
  TIn,
  TOut = TIn
>(
  config: ABTConfig<B, TIn, TOut>
): ABTInstance<B, TIn, TOut>

// Implementação
export function ABT<
  B extends string,
  TIn = string,
  TOut = TIn
>(
  brandOrConfig: B | ABTConfig<B, TIn, TOut>,
  maybeValidator?: (value: any) => boolean
): ABTInstance<B, any, any> {
  const config: ABTConfig<B, any, any> =
    typeof brandOrConfig === "string"
      ? {
          brand: brandOrConfig,
          validate: maybeValidator,
          transform: (v: unknown) => (String(v).trim() as unknown),
        }
      : brandOrConfig

  const { brand, validate, transform, schema } = config
  const stamp = STAMP<B>()

  const runTransform = (input: any): any => {
    if (schema?.parse) {
      return schema.parse(input)
    }

    const base = transform ? transform(input) : (input as any)

    if (schema?.safeParse) {
      const res = schema.safeParse(base)
      if (!res.success) {
        throw new TypeError(
          `Value for ${brand} failed schema validation: ${String(
            (res as any).error ?? "unknown error"
          )}`
        )
      }
      return res.data
    }

    return base
  }

  const runValidate = (value: any): boolean => {
    if (validate && !validate(value)) return false
    return true
  }

  const of = (raw: any) => {
    const transformed = runTransform(raw)

    if (!runValidate(transformed)) {
      throw new TypeError(
        `Value '${String(transformed)}' does not satisfy ${brand} validator`
      )
    }

    return stamp.of(transformed)
  }

  return {
    brand,

    of,

    make(value: any) {
      return of(value)
    },

    un(v: Brand<any, B>) {
      return stamp.un(v)
    },

    validate(value: any) {
      try {
        const transformed = runTransform(value)
        return runValidate(transformed)
      } catch {
        return false
      }
    },

    safe(value: any) {
      try {
        const v = of(value)
        return { ok: true, value: v } as const
      } catch (e: any) {
        const error =
          e instanceof Error
            ? e
            : new Error(`Invalid value for ${brand}: ${String(e)}`)
        return { ok: false, error } as const
      }
    },

    is(value: unknown): value is Brand<any, B> {
      // Check estrutural super simples: confia no brand phantom.
      // Em runtime, isso é frágil (TS apaga tipos), mas ajuda na leitura e em alguns checks.
      // Opcionalmente: pode-se marcar com Symbol em runtime.
      return typeof value !== "undefined"
    },

    equal(a: Brand<any, B>, b: Brand<any, B>): boolean {
      return this.un(a) === this.un(b)
    },
  }
} 