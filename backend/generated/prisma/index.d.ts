
/**
 * Client
**/

import * as runtime from './runtime/client.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model empresas
 * 
 */
export type empresas = $Result.DefaultSelection<Prisma.$empresasPayload>
/**
 * Model empleados
 * 
 */
export type empleados = $Result.DefaultSelection<Prisma.$empleadosPayload>
/**
 * Model equipos
 * This table contains check constraints and requires additional setup for migrations. Visit https://pris.ly/d/check-constraints for more info.
 */
export type equipos = $Result.DefaultSelection<Prisma.$equiposPayload>
/**
 * Model marcas
 * 
 */
export type marcas = $Result.DefaultSelection<Prisma.$marcasPayload>
/**
 * Model sedes
 * 
 */
export type sedes = $Result.DefaultSelection<Prisma.$sedesPayload>
/**
 * Model almacenes
 * 
 */
export type almacenes = $Result.DefaultSelection<Prisma.$almacenesPayload>
/**
 * Model tipos_de_equipos
 * 
 */
export type tipos_de_equipos = $Result.DefaultSelection<Prisma.$tipos_de_equiposPayload>

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Empresas
 * const empresas = await prisma.empresas.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  const U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Empresas
   * const empresas = await prisma.empresas.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://pris.ly/d/client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://pris.ly/d/raw-queries).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>

  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<ClientOptions>, ExtArgs, $Utils.Call<Prisma.TypeMapCb<ClientOptions>, {
    extArgs: ExtArgs
  }>>

      /**
   * `prisma.empresas`: Exposes CRUD operations for the **empresas** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Empresas
    * const empresas = await prisma.empresas.findMany()
    * ```
    */
  get empresas(): Prisma.empresasDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.empleados`: Exposes CRUD operations for the **empleados** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Empleados
    * const empleados = await prisma.empleados.findMany()
    * ```
    */
  get empleados(): Prisma.empleadosDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.equipos`: Exposes CRUD operations for the **equipos** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Equipos
    * const equipos = await prisma.equipos.findMany()
    * ```
    */
  get equipos(): Prisma.equiposDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.marcas`: Exposes CRUD operations for the **marcas** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Marcas
    * const marcas = await prisma.marcas.findMany()
    * ```
    */
  get marcas(): Prisma.marcasDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.sedes`: Exposes CRUD operations for the **sedes** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Sedes
    * const sedes = await prisma.sedes.findMany()
    * ```
    */
  get sedes(): Prisma.sedesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.almacenes`: Exposes CRUD operations for the **almacenes** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Almacenes
    * const almacenes = await prisma.almacenes.findMany()
    * ```
    */
  get almacenes(): Prisma.almacenesDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.tipos_de_equipos`: Exposes CRUD operations for the **tipos_de_equipos** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Tipos_de_equipos
    * const tipos_de_equipos = await prisma.tipos_de_equipos.findMany()
    * ```
    */
  get tipos_de_equipos(): Prisma.tipos_de_equiposDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 7.2.0
   * Query Engine version: 0c8ef2ce45c83248ab3df073180d5eda9e8be7a3
   */
  export type PrismaVersion = {
    client: string
    engine: string
  }

  export const prismaVersion: PrismaVersion

  /**
   * Utility Types
   */


  export import Bytes = runtime.Bytes
  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    *
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    *
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    empresas: 'empresas',
    empleados: 'empleados',
    equipos: 'equipos',
    marcas: 'marcas',
    sedes: 'sedes',
    almacenes: 'almacenes',
    tipos_de_equipos: 'tipos_de_equipos'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]



  interface TypeMapCb<ClientOptions = {}> extends $Utils.Fn<{extArgs: $Extensions.InternalArgs }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
    globalOmitOptions: {
      omit: GlobalOmitOptions
    }
    meta: {
      modelProps: "empresas" | "empleados" | "equipos" | "marcas" | "sedes" | "almacenes" | "tipos_de_equipos"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      empresas: {
        payload: Prisma.$empresasPayload<ExtArgs>
        fields: Prisma.empresasFieldRefs
        operations: {
          findUnique: {
            args: Prisma.empresasFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empresasPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.empresasFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empresasPayload>
          }
          findFirst: {
            args: Prisma.empresasFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empresasPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.empresasFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empresasPayload>
          }
          findMany: {
            args: Prisma.empresasFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empresasPayload>[]
          }
          create: {
            args: Prisma.empresasCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empresasPayload>
          }
          createMany: {
            args: Prisma.empresasCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.empresasCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empresasPayload>[]
          }
          delete: {
            args: Prisma.empresasDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empresasPayload>
          }
          update: {
            args: Prisma.empresasUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empresasPayload>
          }
          deleteMany: {
            args: Prisma.empresasDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.empresasUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.empresasUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empresasPayload>[]
          }
          upsert: {
            args: Prisma.empresasUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empresasPayload>
          }
          aggregate: {
            args: Prisma.EmpresasAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEmpresas>
          }
          groupBy: {
            args: Prisma.empresasGroupByArgs<ExtArgs>
            result: $Utils.Optional<EmpresasGroupByOutputType>[]
          }
          count: {
            args: Prisma.empresasCountArgs<ExtArgs>
            result: $Utils.Optional<EmpresasCountAggregateOutputType> | number
          }
        }
      }
      empleados: {
        payload: Prisma.$empleadosPayload<ExtArgs>
        fields: Prisma.empleadosFieldRefs
        operations: {
          findUnique: {
            args: Prisma.empleadosFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empleadosPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.empleadosFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empleadosPayload>
          }
          findFirst: {
            args: Prisma.empleadosFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empleadosPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.empleadosFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empleadosPayload>
          }
          findMany: {
            args: Prisma.empleadosFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empleadosPayload>[]
          }
          create: {
            args: Prisma.empleadosCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empleadosPayload>
          }
          createMany: {
            args: Prisma.empleadosCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.empleadosCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empleadosPayload>[]
          }
          delete: {
            args: Prisma.empleadosDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empleadosPayload>
          }
          update: {
            args: Prisma.empleadosUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empleadosPayload>
          }
          deleteMany: {
            args: Prisma.empleadosDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.empleadosUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.empleadosUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empleadosPayload>[]
          }
          upsert: {
            args: Prisma.empleadosUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$empleadosPayload>
          }
          aggregate: {
            args: Prisma.EmpleadosAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEmpleados>
          }
          groupBy: {
            args: Prisma.empleadosGroupByArgs<ExtArgs>
            result: $Utils.Optional<EmpleadosGroupByOutputType>[]
          }
          count: {
            args: Prisma.empleadosCountArgs<ExtArgs>
            result: $Utils.Optional<EmpleadosCountAggregateOutputType> | number
          }
        }
      }
      equipos: {
        payload: Prisma.$equiposPayload<ExtArgs>
        fields: Prisma.equiposFieldRefs
        operations: {
          findUnique: {
            args: Prisma.equiposFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$equiposPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.equiposFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$equiposPayload>
          }
          findFirst: {
            args: Prisma.equiposFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$equiposPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.equiposFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$equiposPayload>
          }
          findMany: {
            args: Prisma.equiposFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$equiposPayload>[]
          }
          create: {
            args: Prisma.equiposCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$equiposPayload>
          }
          createMany: {
            args: Prisma.equiposCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.equiposCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$equiposPayload>[]
          }
          delete: {
            args: Prisma.equiposDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$equiposPayload>
          }
          update: {
            args: Prisma.equiposUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$equiposPayload>
          }
          deleteMany: {
            args: Prisma.equiposDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.equiposUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.equiposUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$equiposPayload>[]
          }
          upsert: {
            args: Prisma.equiposUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$equiposPayload>
          }
          aggregate: {
            args: Prisma.EquiposAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateEquipos>
          }
          groupBy: {
            args: Prisma.equiposGroupByArgs<ExtArgs>
            result: $Utils.Optional<EquiposGroupByOutputType>[]
          }
          count: {
            args: Prisma.equiposCountArgs<ExtArgs>
            result: $Utils.Optional<EquiposCountAggregateOutputType> | number
          }
        }
      }
      marcas: {
        payload: Prisma.$marcasPayload<ExtArgs>
        fields: Prisma.marcasFieldRefs
        operations: {
          findUnique: {
            args: Prisma.marcasFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$marcasPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.marcasFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$marcasPayload>
          }
          findFirst: {
            args: Prisma.marcasFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$marcasPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.marcasFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$marcasPayload>
          }
          findMany: {
            args: Prisma.marcasFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$marcasPayload>[]
          }
          create: {
            args: Prisma.marcasCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$marcasPayload>
          }
          createMany: {
            args: Prisma.marcasCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.marcasCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$marcasPayload>[]
          }
          delete: {
            args: Prisma.marcasDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$marcasPayload>
          }
          update: {
            args: Prisma.marcasUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$marcasPayload>
          }
          deleteMany: {
            args: Prisma.marcasDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.marcasUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.marcasUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$marcasPayload>[]
          }
          upsert: {
            args: Prisma.marcasUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$marcasPayload>
          }
          aggregate: {
            args: Prisma.MarcasAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMarcas>
          }
          groupBy: {
            args: Prisma.marcasGroupByArgs<ExtArgs>
            result: $Utils.Optional<MarcasGroupByOutputType>[]
          }
          count: {
            args: Prisma.marcasCountArgs<ExtArgs>
            result: $Utils.Optional<MarcasCountAggregateOutputType> | number
          }
        }
      }
      sedes: {
        payload: Prisma.$sedesPayload<ExtArgs>
        fields: Prisma.sedesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.sedesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sedesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.sedesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sedesPayload>
          }
          findFirst: {
            args: Prisma.sedesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sedesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.sedesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sedesPayload>
          }
          findMany: {
            args: Prisma.sedesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sedesPayload>[]
          }
          create: {
            args: Prisma.sedesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sedesPayload>
          }
          createMany: {
            args: Prisma.sedesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.sedesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sedesPayload>[]
          }
          delete: {
            args: Prisma.sedesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sedesPayload>
          }
          update: {
            args: Prisma.sedesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sedesPayload>
          }
          deleteMany: {
            args: Prisma.sedesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.sedesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.sedesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sedesPayload>[]
          }
          upsert: {
            args: Prisma.sedesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$sedesPayload>
          }
          aggregate: {
            args: Prisma.SedesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSedes>
          }
          groupBy: {
            args: Prisma.sedesGroupByArgs<ExtArgs>
            result: $Utils.Optional<SedesGroupByOutputType>[]
          }
          count: {
            args: Prisma.sedesCountArgs<ExtArgs>
            result: $Utils.Optional<SedesCountAggregateOutputType> | number
          }
        }
      }
      almacenes: {
        payload: Prisma.$almacenesPayload<ExtArgs>
        fields: Prisma.almacenesFieldRefs
        operations: {
          findUnique: {
            args: Prisma.almacenesFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$almacenesPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.almacenesFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$almacenesPayload>
          }
          findFirst: {
            args: Prisma.almacenesFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$almacenesPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.almacenesFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$almacenesPayload>
          }
          findMany: {
            args: Prisma.almacenesFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$almacenesPayload>[]
          }
          create: {
            args: Prisma.almacenesCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$almacenesPayload>
          }
          createMany: {
            args: Prisma.almacenesCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.almacenesCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$almacenesPayload>[]
          }
          delete: {
            args: Prisma.almacenesDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$almacenesPayload>
          }
          update: {
            args: Prisma.almacenesUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$almacenesPayload>
          }
          deleteMany: {
            args: Prisma.almacenesDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.almacenesUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.almacenesUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$almacenesPayload>[]
          }
          upsert: {
            args: Prisma.almacenesUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$almacenesPayload>
          }
          aggregate: {
            args: Prisma.AlmacenesAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAlmacenes>
          }
          groupBy: {
            args: Prisma.almacenesGroupByArgs<ExtArgs>
            result: $Utils.Optional<AlmacenesGroupByOutputType>[]
          }
          count: {
            args: Prisma.almacenesCountArgs<ExtArgs>
            result: $Utils.Optional<AlmacenesCountAggregateOutputType> | number
          }
        }
      }
      tipos_de_equipos: {
        payload: Prisma.$tipos_de_equiposPayload<ExtArgs>
        fields: Prisma.tipos_de_equiposFieldRefs
        operations: {
          findUnique: {
            args: Prisma.tipos_de_equiposFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tipos_de_equiposPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.tipos_de_equiposFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tipos_de_equiposPayload>
          }
          findFirst: {
            args: Prisma.tipos_de_equiposFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tipos_de_equiposPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.tipos_de_equiposFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tipos_de_equiposPayload>
          }
          findMany: {
            args: Prisma.tipos_de_equiposFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tipos_de_equiposPayload>[]
          }
          create: {
            args: Prisma.tipos_de_equiposCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tipos_de_equiposPayload>
          }
          createMany: {
            args: Prisma.tipos_de_equiposCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.tipos_de_equiposCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tipos_de_equiposPayload>[]
          }
          delete: {
            args: Prisma.tipos_de_equiposDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tipos_de_equiposPayload>
          }
          update: {
            args: Prisma.tipos_de_equiposUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tipos_de_equiposPayload>
          }
          deleteMany: {
            args: Prisma.tipos_de_equiposDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.tipos_de_equiposUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateManyAndReturn: {
            args: Prisma.tipos_de_equiposUpdateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tipos_de_equiposPayload>[]
          }
          upsert: {
            args: Prisma.tipos_de_equiposUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$tipos_de_equiposPayload>
          }
          aggregate: {
            args: Prisma.Tipos_de_equiposAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTipos_de_equipos>
          }
          groupBy: {
            args: Prisma.tipos_de_equiposGroupByArgs<ExtArgs>
            result: $Utils.Optional<Tipos_de_equiposGroupByOutputType>[]
          }
          count: {
            args: Prisma.tipos_de_equiposCountArgs<ExtArgs>
            result: $Utils.Optional<Tipos_de_equiposCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Shorthand for `emit: 'stdout'`
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events only
     * log: [
     *   { emit: 'event', level: 'query' },
     *   { emit: 'event', level: 'info' },
     *   { emit: 'event', level: 'warn' }
     *   { emit: 'event', level: 'error' }
     * ]
     * 
     * / Emit as events and log to stdout
     * og: [
     *  { emit: 'stdout', level: 'query' },
     *  { emit: 'stdout', level: 'info' },
     *  { emit: 'stdout', level: 'warn' }
     *  { emit: 'stdout', level: 'error' }
     * 
     * ```
     * Read more in our [docs](https://pris.ly/d/logging).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
    /**
     * Instance of a Driver Adapter, e.g., like one provided by `@prisma/adapter-planetscale`
     */
    adapter?: runtime.SqlDriverAdapterFactory
    /**
     * Prisma Accelerate URL allowing the client to connect through Accelerate instead of a direct database.
     */
    accelerateUrl?: string
    /**
     * Global configuration for omitting model fields by default.
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   omit: {
     *     user: {
     *       password: true
     *     }
     *   }
     * })
     * ```
     */
    omit?: Prisma.GlobalOmitConfig
    /**
     * SQL commenter plugins that add metadata to SQL queries as comments.
     * Comments follow the sqlcommenter format: https://google.github.io/sqlcommenter/
     * 
     * @example
     * ```
     * const prisma = new PrismaClient({
     *   adapter,
     *   comments: [
     *     traceContext(),
     *     queryInsights(),
     *   ],
     * })
     * ```
     */
    comments?: runtime.SqlCommenterPlugin[]
  }
  export type GlobalOmitConfig = {
    empresas?: empresasOmit
    empleados?: empleadosOmit
    equipos?: equiposOmit
    marcas?: marcasOmit
    sedes?: sedesOmit
    almacenes?: almacenesOmit
    tipos_de_equipos?: tipos_de_equiposOmit
  }

  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

  export type GetLogType<T> = CheckIsLogLevel<
    T extends LogDefinition ? T['level'] : T
  >;

  export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
    ? GetLogType<T[number]>
    : never;

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'updateManyAndReturn'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type EmpresasCountOutputType
   */

  export type EmpresasCountOutputType = {
    sedes: number
  }

  export type EmpresasCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sedes?: boolean | EmpresasCountOutputTypeCountSedesArgs
  }

  // Custom InputTypes
  /**
   * EmpresasCountOutputType without action
   */
  export type EmpresasCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmpresasCountOutputType
     */
    select?: EmpresasCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * EmpresasCountOutputType without action
   */
  export type EmpresasCountOutputTypeCountSedesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: sedesWhereInput
  }


  /**
   * Count Type EmpleadosCountOutputType
   */

  export type EmpleadosCountOutputType = {
    equipos: number
  }

  export type EmpleadosCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    equipos?: boolean | EmpleadosCountOutputTypeCountEquiposArgs
  }

  // Custom InputTypes
  /**
   * EmpleadosCountOutputType without action
   */
  export type EmpleadosCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the EmpleadosCountOutputType
     */
    select?: EmpleadosCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * EmpleadosCountOutputType without action
   */
  export type EmpleadosCountOutputTypeCountEquiposArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: equiposWhereInput
  }


  /**
   * Count Type MarcasCountOutputType
   */

  export type MarcasCountOutputType = {
    equipos: number
  }

  export type MarcasCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    equipos?: boolean | MarcasCountOutputTypeCountEquiposArgs
  }

  // Custom InputTypes
  /**
   * MarcasCountOutputType without action
   */
  export type MarcasCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MarcasCountOutputType
     */
    select?: MarcasCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * MarcasCountOutputType without action
   */
  export type MarcasCountOutputTypeCountEquiposArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: equiposWhereInput
  }


  /**
   * Count Type SedesCountOutputType
   */

  export type SedesCountOutputType = {
    almacenes: number
    equipos: number
  }

  export type SedesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    almacenes?: boolean | SedesCountOutputTypeCountAlmacenesArgs
    equipos?: boolean | SedesCountOutputTypeCountEquiposArgs
  }

  // Custom InputTypes
  /**
   * SedesCountOutputType without action
   */
  export type SedesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SedesCountOutputType
     */
    select?: SedesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * SedesCountOutputType without action
   */
  export type SedesCountOutputTypeCountAlmacenesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: almacenesWhereInput
  }

  /**
   * SedesCountOutputType without action
   */
  export type SedesCountOutputTypeCountEquiposArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: equiposWhereInput
  }


  /**
   * Count Type AlmacenesCountOutputType
   */

  export type AlmacenesCountOutputType = {
    equipos: number
  }

  export type AlmacenesCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    equipos?: boolean | AlmacenesCountOutputTypeCountEquiposArgs
  }

  // Custom InputTypes
  /**
   * AlmacenesCountOutputType without action
   */
  export type AlmacenesCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AlmacenesCountOutputType
     */
    select?: AlmacenesCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * AlmacenesCountOutputType without action
   */
  export type AlmacenesCountOutputTypeCountEquiposArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: equiposWhereInput
  }


  /**
   * Count Type Tipos_de_equiposCountOutputType
   */

  export type Tipos_de_equiposCountOutputType = {
    equipos: number
  }

  export type Tipos_de_equiposCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    equipos?: boolean | Tipos_de_equiposCountOutputTypeCountEquiposArgs
  }

  // Custom InputTypes
  /**
   * Tipos_de_equiposCountOutputType without action
   */
  export type Tipos_de_equiposCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Tipos_de_equiposCountOutputType
     */
    select?: Tipos_de_equiposCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * Tipos_de_equiposCountOutputType without action
   */
  export type Tipos_de_equiposCountOutputTypeCountEquiposArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: equiposWhereInput
  }


  /**
   * Models
   */

  /**
   * Model empresas
   */

  export type AggregateEmpresas = {
    _count: EmpresasCountAggregateOutputType | null
    _avg: EmpresasAvgAggregateOutputType | null
    _sum: EmpresasSumAggregateOutputType | null
    _min: EmpresasMinAggregateOutputType | null
    _max: EmpresasMaxAggregateOutputType | null
  }

  export type EmpresasAvgAggregateOutputType = {
    id_empresa: number | null
  }

  export type EmpresasSumAggregateOutputType = {
    id_empresa: bigint | null
  }

  export type EmpresasMinAggregateOutputType = {
    id_empresa: bigint | null
    codigo_empresa: string | null
    nombre: string | null
    razon_social: string | null
    nit: string | null
    telefono: string | null
    email: string | null
    direccion: string | null
    activo: boolean | null
    fecha_creacion: Date | null
  }

  export type EmpresasMaxAggregateOutputType = {
    id_empresa: bigint | null
    codigo_empresa: string | null
    nombre: string | null
    razon_social: string | null
    nit: string | null
    telefono: string | null
    email: string | null
    direccion: string | null
    activo: boolean | null
    fecha_creacion: Date | null
  }

  export type EmpresasCountAggregateOutputType = {
    id_empresa: number
    codigo_empresa: number
    nombre: number
    razon_social: number
    nit: number
    telefono: number
    email: number
    direccion: number
    activo: number
    fecha_creacion: number
    _all: number
  }


  export type EmpresasAvgAggregateInputType = {
    id_empresa?: true
  }

  export type EmpresasSumAggregateInputType = {
    id_empresa?: true
  }

  export type EmpresasMinAggregateInputType = {
    id_empresa?: true
    codigo_empresa?: true
    nombre?: true
    razon_social?: true
    nit?: true
    telefono?: true
    email?: true
    direccion?: true
    activo?: true
    fecha_creacion?: true
  }

  export type EmpresasMaxAggregateInputType = {
    id_empresa?: true
    codigo_empresa?: true
    nombre?: true
    razon_social?: true
    nit?: true
    telefono?: true
    email?: true
    direccion?: true
    activo?: true
    fecha_creacion?: true
  }

  export type EmpresasCountAggregateInputType = {
    id_empresa?: true
    codigo_empresa?: true
    nombre?: true
    razon_social?: true
    nit?: true
    telefono?: true
    email?: true
    direccion?: true
    activo?: true
    fecha_creacion?: true
    _all?: true
  }

  export type EmpresasAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which empresas to aggregate.
     */
    where?: empresasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of empresas to fetch.
     */
    orderBy?: empresasOrderByWithRelationInput | empresasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: empresasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` empresas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` empresas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned empresas
    **/
    _count?: true | EmpresasCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EmpresasAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EmpresasSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EmpresasMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EmpresasMaxAggregateInputType
  }

  export type GetEmpresasAggregateType<T extends EmpresasAggregateArgs> = {
        [P in keyof T & keyof AggregateEmpresas]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEmpresas[P]>
      : GetScalarType<T[P], AggregateEmpresas[P]>
  }




  export type empresasGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: empresasWhereInput
    orderBy?: empresasOrderByWithAggregationInput | empresasOrderByWithAggregationInput[]
    by: EmpresasScalarFieldEnum[] | EmpresasScalarFieldEnum
    having?: empresasScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EmpresasCountAggregateInputType | true
    _avg?: EmpresasAvgAggregateInputType
    _sum?: EmpresasSumAggregateInputType
    _min?: EmpresasMinAggregateInputType
    _max?: EmpresasMaxAggregateInputType
  }

  export type EmpresasGroupByOutputType = {
    id_empresa: bigint
    codigo_empresa: string
    nombre: string
    razon_social: string | null
    nit: string | null
    telefono: string | null
    email: string | null
    direccion: string | null
    activo: boolean
    fecha_creacion: Date
    _count: EmpresasCountAggregateOutputType | null
    _avg: EmpresasAvgAggregateOutputType | null
    _sum: EmpresasSumAggregateOutputType | null
    _min: EmpresasMinAggregateOutputType | null
    _max: EmpresasMaxAggregateOutputType | null
  }

  type GetEmpresasGroupByPayload<T extends empresasGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EmpresasGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EmpresasGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EmpresasGroupByOutputType[P]>
            : GetScalarType<T[P], EmpresasGroupByOutputType[P]>
        }
      >
    >


  export type empresasSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_empresa?: boolean
    codigo_empresa?: boolean
    nombre?: boolean
    razon_social?: boolean
    nit?: boolean
    telefono?: boolean
    email?: boolean
    direccion?: boolean
    activo?: boolean
    fecha_creacion?: boolean
    sedes?: boolean | empresas$sedesArgs<ExtArgs>
    _count?: boolean | EmpresasCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["empresas"]>

  export type empresasSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_empresa?: boolean
    codigo_empresa?: boolean
    nombre?: boolean
    razon_social?: boolean
    nit?: boolean
    telefono?: boolean
    email?: boolean
    direccion?: boolean
    activo?: boolean
    fecha_creacion?: boolean
  }, ExtArgs["result"]["empresas"]>

  export type empresasSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_empresa?: boolean
    codigo_empresa?: boolean
    nombre?: boolean
    razon_social?: boolean
    nit?: boolean
    telefono?: boolean
    email?: boolean
    direccion?: boolean
    activo?: boolean
    fecha_creacion?: boolean
  }, ExtArgs["result"]["empresas"]>

  export type empresasSelectScalar = {
    id_empresa?: boolean
    codigo_empresa?: boolean
    nombre?: boolean
    razon_social?: boolean
    nit?: boolean
    telefono?: boolean
    email?: boolean
    direccion?: boolean
    activo?: boolean
    fecha_creacion?: boolean
  }

  export type empresasOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_empresa" | "codigo_empresa" | "nombre" | "razon_social" | "nit" | "telefono" | "email" | "direccion" | "activo" | "fecha_creacion", ExtArgs["result"]["empresas"]>
  export type empresasInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sedes?: boolean | empresas$sedesArgs<ExtArgs>
    _count?: boolean | EmpresasCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type empresasIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type empresasIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $empresasPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "empresas"
    objects: {
      sedes: Prisma.$sedesPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id_empresa: bigint
      codigo_empresa: string
      nombre: string
      razon_social: string | null
      nit: string | null
      telefono: string | null
      email: string | null
      direccion: string | null
      activo: boolean
      fecha_creacion: Date
    }, ExtArgs["result"]["empresas"]>
    composites: {}
  }

  type empresasGetPayload<S extends boolean | null | undefined | empresasDefaultArgs> = $Result.GetResult<Prisma.$empresasPayload, S>

  type empresasCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<empresasFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EmpresasCountAggregateInputType | true
    }

  export interface empresasDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['empresas'], meta: { name: 'empresas' } }
    /**
     * Find zero or one Empresas that matches the filter.
     * @param {empresasFindUniqueArgs} args - Arguments to find a Empresas
     * @example
     * // Get one Empresas
     * const empresas = await prisma.empresas.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends empresasFindUniqueArgs>(args: SelectSubset<T, empresasFindUniqueArgs<ExtArgs>>): Prisma__empresasClient<$Result.GetResult<Prisma.$empresasPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Empresas that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {empresasFindUniqueOrThrowArgs} args - Arguments to find a Empresas
     * @example
     * // Get one Empresas
     * const empresas = await prisma.empresas.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends empresasFindUniqueOrThrowArgs>(args: SelectSubset<T, empresasFindUniqueOrThrowArgs<ExtArgs>>): Prisma__empresasClient<$Result.GetResult<Prisma.$empresasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Empresas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {empresasFindFirstArgs} args - Arguments to find a Empresas
     * @example
     * // Get one Empresas
     * const empresas = await prisma.empresas.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends empresasFindFirstArgs>(args?: SelectSubset<T, empresasFindFirstArgs<ExtArgs>>): Prisma__empresasClient<$Result.GetResult<Prisma.$empresasPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Empresas that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {empresasFindFirstOrThrowArgs} args - Arguments to find a Empresas
     * @example
     * // Get one Empresas
     * const empresas = await prisma.empresas.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends empresasFindFirstOrThrowArgs>(args?: SelectSubset<T, empresasFindFirstOrThrowArgs<ExtArgs>>): Prisma__empresasClient<$Result.GetResult<Prisma.$empresasPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Empresas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {empresasFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Empresas
     * const empresas = await prisma.empresas.findMany()
     * 
     * // Get first 10 Empresas
     * const empresas = await prisma.empresas.findMany({ take: 10 })
     * 
     * // Only select the `id_empresa`
     * const empresasWithId_empresaOnly = await prisma.empresas.findMany({ select: { id_empresa: true } })
     * 
     */
    findMany<T extends empresasFindManyArgs>(args?: SelectSubset<T, empresasFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$empresasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Empresas.
     * @param {empresasCreateArgs} args - Arguments to create a Empresas.
     * @example
     * // Create one Empresas
     * const Empresas = await prisma.empresas.create({
     *   data: {
     *     // ... data to create a Empresas
     *   }
     * })
     * 
     */
    create<T extends empresasCreateArgs>(args: SelectSubset<T, empresasCreateArgs<ExtArgs>>): Prisma__empresasClient<$Result.GetResult<Prisma.$empresasPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Empresas.
     * @param {empresasCreateManyArgs} args - Arguments to create many Empresas.
     * @example
     * // Create many Empresas
     * const empresas = await prisma.empresas.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends empresasCreateManyArgs>(args?: SelectSubset<T, empresasCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Empresas and returns the data saved in the database.
     * @param {empresasCreateManyAndReturnArgs} args - Arguments to create many Empresas.
     * @example
     * // Create many Empresas
     * const empresas = await prisma.empresas.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Empresas and only return the `id_empresa`
     * const empresasWithId_empresaOnly = await prisma.empresas.createManyAndReturn({
     *   select: { id_empresa: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends empresasCreateManyAndReturnArgs>(args?: SelectSubset<T, empresasCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$empresasPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Empresas.
     * @param {empresasDeleteArgs} args - Arguments to delete one Empresas.
     * @example
     * // Delete one Empresas
     * const Empresas = await prisma.empresas.delete({
     *   where: {
     *     // ... filter to delete one Empresas
     *   }
     * })
     * 
     */
    delete<T extends empresasDeleteArgs>(args: SelectSubset<T, empresasDeleteArgs<ExtArgs>>): Prisma__empresasClient<$Result.GetResult<Prisma.$empresasPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Empresas.
     * @param {empresasUpdateArgs} args - Arguments to update one Empresas.
     * @example
     * // Update one Empresas
     * const empresas = await prisma.empresas.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends empresasUpdateArgs>(args: SelectSubset<T, empresasUpdateArgs<ExtArgs>>): Prisma__empresasClient<$Result.GetResult<Prisma.$empresasPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Empresas.
     * @param {empresasDeleteManyArgs} args - Arguments to filter Empresas to delete.
     * @example
     * // Delete a few Empresas
     * const { count } = await prisma.empresas.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends empresasDeleteManyArgs>(args?: SelectSubset<T, empresasDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Empresas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {empresasUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Empresas
     * const empresas = await prisma.empresas.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends empresasUpdateManyArgs>(args: SelectSubset<T, empresasUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Empresas and returns the data updated in the database.
     * @param {empresasUpdateManyAndReturnArgs} args - Arguments to update many Empresas.
     * @example
     * // Update many Empresas
     * const empresas = await prisma.empresas.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Empresas and only return the `id_empresa`
     * const empresasWithId_empresaOnly = await prisma.empresas.updateManyAndReturn({
     *   select: { id_empresa: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends empresasUpdateManyAndReturnArgs>(args: SelectSubset<T, empresasUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$empresasPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Empresas.
     * @param {empresasUpsertArgs} args - Arguments to update or create a Empresas.
     * @example
     * // Update or create a Empresas
     * const empresas = await prisma.empresas.upsert({
     *   create: {
     *     // ... data to create a Empresas
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Empresas we want to update
     *   }
     * })
     */
    upsert<T extends empresasUpsertArgs>(args: SelectSubset<T, empresasUpsertArgs<ExtArgs>>): Prisma__empresasClient<$Result.GetResult<Prisma.$empresasPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Empresas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {empresasCountArgs} args - Arguments to filter Empresas to count.
     * @example
     * // Count the number of Empresas
     * const count = await prisma.empresas.count({
     *   where: {
     *     // ... the filter for the Empresas we want to count
     *   }
     * })
    **/
    count<T extends empresasCountArgs>(
      args?: Subset<T, empresasCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EmpresasCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Empresas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmpresasAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EmpresasAggregateArgs>(args: Subset<T, EmpresasAggregateArgs>): Prisma.PrismaPromise<GetEmpresasAggregateType<T>>

    /**
     * Group by Empresas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {empresasGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends empresasGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: empresasGroupByArgs['orderBy'] }
        : { orderBy?: empresasGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, empresasGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmpresasGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the empresas model
   */
  readonly fields: empresasFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for empresas.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__empresasClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sedes<T extends empresas$sedesArgs<ExtArgs> = {}>(args?: Subset<T, empresas$sedesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the empresas model
   */
  interface empresasFieldRefs {
    readonly id_empresa: FieldRef<"empresas", 'BigInt'>
    readonly codigo_empresa: FieldRef<"empresas", 'String'>
    readonly nombre: FieldRef<"empresas", 'String'>
    readonly razon_social: FieldRef<"empresas", 'String'>
    readonly nit: FieldRef<"empresas", 'String'>
    readonly telefono: FieldRef<"empresas", 'String'>
    readonly email: FieldRef<"empresas", 'String'>
    readonly direccion: FieldRef<"empresas", 'String'>
    readonly activo: FieldRef<"empresas", 'Boolean'>
    readonly fecha_creacion: FieldRef<"empresas", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * empresas findUnique
   */
  export type empresasFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empresas
     */
    select?: empresasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empresas
     */
    omit?: empresasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empresasInclude<ExtArgs> | null
    /**
     * Filter, which empresas to fetch.
     */
    where: empresasWhereUniqueInput
  }

  /**
   * empresas findUniqueOrThrow
   */
  export type empresasFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empresas
     */
    select?: empresasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empresas
     */
    omit?: empresasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empresasInclude<ExtArgs> | null
    /**
     * Filter, which empresas to fetch.
     */
    where: empresasWhereUniqueInput
  }

  /**
   * empresas findFirst
   */
  export type empresasFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empresas
     */
    select?: empresasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empresas
     */
    omit?: empresasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empresasInclude<ExtArgs> | null
    /**
     * Filter, which empresas to fetch.
     */
    where?: empresasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of empresas to fetch.
     */
    orderBy?: empresasOrderByWithRelationInput | empresasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for empresas.
     */
    cursor?: empresasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` empresas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` empresas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of empresas.
     */
    distinct?: EmpresasScalarFieldEnum | EmpresasScalarFieldEnum[]
  }

  /**
   * empresas findFirstOrThrow
   */
  export type empresasFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empresas
     */
    select?: empresasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empresas
     */
    omit?: empresasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empresasInclude<ExtArgs> | null
    /**
     * Filter, which empresas to fetch.
     */
    where?: empresasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of empresas to fetch.
     */
    orderBy?: empresasOrderByWithRelationInput | empresasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for empresas.
     */
    cursor?: empresasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` empresas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` empresas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of empresas.
     */
    distinct?: EmpresasScalarFieldEnum | EmpresasScalarFieldEnum[]
  }

  /**
   * empresas findMany
   */
  export type empresasFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empresas
     */
    select?: empresasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empresas
     */
    omit?: empresasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empresasInclude<ExtArgs> | null
    /**
     * Filter, which empresas to fetch.
     */
    where?: empresasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of empresas to fetch.
     */
    orderBy?: empresasOrderByWithRelationInput | empresasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing empresas.
     */
    cursor?: empresasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` empresas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` empresas.
     */
    skip?: number
    distinct?: EmpresasScalarFieldEnum | EmpresasScalarFieldEnum[]
  }

  /**
   * empresas create
   */
  export type empresasCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empresas
     */
    select?: empresasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empresas
     */
    omit?: empresasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empresasInclude<ExtArgs> | null
    /**
     * The data needed to create a empresas.
     */
    data: XOR<empresasCreateInput, empresasUncheckedCreateInput>
  }

  /**
   * empresas createMany
   */
  export type empresasCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many empresas.
     */
    data: empresasCreateManyInput | empresasCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * empresas createManyAndReturn
   */
  export type empresasCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empresas
     */
    select?: empresasSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the empresas
     */
    omit?: empresasOmit<ExtArgs> | null
    /**
     * The data used to create many empresas.
     */
    data: empresasCreateManyInput | empresasCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * empresas update
   */
  export type empresasUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empresas
     */
    select?: empresasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empresas
     */
    omit?: empresasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empresasInclude<ExtArgs> | null
    /**
     * The data needed to update a empresas.
     */
    data: XOR<empresasUpdateInput, empresasUncheckedUpdateInput>
    /**
     * Choose, which empresas to update.
     */
    where: empresasWhereUniqueInput
  }

  /**
   * empresas updateMany
   */
  export type empresasUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update empresas.
     */
    data: XOR<empresasUpdateManyMutationInput, empresasUncheckedUpdateManyInput>
    /**
     * Filter which empresas to update
     */
    where?: empresasWhereInput
    /**
     * Limit how many empresas to update.
     */
    limit?: number
  }

  /**
   * empresas updateManyAndReturn
   */
  export type empresasUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empresas
     */
    select?: empresasSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the empresas
     */
    omit?: empresasOmit<ExtArgs> | null
    /**
     * The data used to update empresas.
     */
    data: XOR<empresasUpdateManyMutationInput, empresasUncheckedUpdateManyInput>
    /**
     * Filter which empresas to update
     */
    where?: empresasWhereInput
    /**
     * Limit how many empresas to update.
     */
    limit?: number
  }

  /**
   * empresas upsert
   */
  export type empresasUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empresas
     */
    select?: empresasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empresas
     */
    omit?: empresasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empresasInclude<ExtArgs> | null
    /**
     * The filter to search for the empresas to update in case it exists.
     */
    where: empresasWhereUniqueInput
    /**
     * In case the empresas found by the `where` argument doesn't exist, create a new empresas with this data.
     */
    create: XOR<empresasCreateInput, empresasUncheckedCreateInput>
    /**
     * In case the empresas was found with the provided `where` argument, update it with this data.
     */
    update: XOR<empresasUpdateInput, empresasUncheckedUpdateInput>
  }

  /**
   * empresas delete
   */
  export type empresasDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empresas
     */
    select?: empresasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empresas
     */
    omit?: empresasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empresasInclude<ExtArgs> | null
    /**
     * Filter which empresas to delete.
     */
    where: empresasWhereUniqueInput
  }

  /**
   * empresas deleteMany
   */
  export type empresasDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which empresas to delete
     */
    where?: empresasWhereInput
    /**
     * Limit how many empresas to delete.
     */
    limit?: number
  }

  /**
   * empresas.sedes
   */
  export type empresas$sedesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesInclude<ExtArgs> | null
    where?: sedesWhereInput
    orderBy?: sedesOrderByWithRelationInput | sedesOrderByWithRelationInput[]
    cursor?: sedesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: SedesScalarFieldEnum | SedesScalarFieldEnum[]
  }

  /**
   * empresas without action
   */
  export type empresasDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empresas
     */
    select?: empresasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empresas
     */
    omit?: empresasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empresasInclude<ExtArgs> | null
  }


  /**
   * Model empleados
   */

  export type AggregateEmpleados = {
    _count: EmpleadosCountAggregateOutputType | null
    _avg: EmpleadosAvgAggregateOutputType | null
    _sum: EmpleadosSumAggregateOutputType | null
    _min: EmpleadosMinAggregateOutputType | null
    _max: EmpleadosMaxAggregateOutputType | null
  }

  export type EmpleadosAvgAggregateOutputType = {
    id_empleados: number | null
  }

  export type EmpleadosSumAggregateOutputType = {
    id_empleados: bigint | null
  }

  export type EmpleadosMinAggregateOutputType = {
    id_empleados: bigint | null
    nombre_completo: string | null
    cedula: string | null
  }

  export type EmpleadosMaxAggregateOutputType = {
    id_empleados: bigint | null
    nombre_completo: string | null
    cedula: string | null
  }

  export type EmpleadosCountAggregateOutputType = {
    id_empleados: number
    nombre_completo: number
    cedula: number
    _all: number
  }


  export type EmpleadosAvgAggregateInputType = {
    id_empleados?: true
  }

  export type EmpleadosSumAggregateInputType = {
    id_empleados?: true
  }

  export type EmpleadosMinAggregateInputType = {
    id_empleados?: true
    nombre_completo?: true
    cedula?: true
  }

  export type EmpleadosMaxAggregateInputType = {
    id_empleados?: true
    nombre_completo?: true
    cedula?: true
  }

  export type EmpleadosCountAggregateInputType = {
    id_empleados?: true
    nombre_completo?: true
    cedula?: true
    _all?: true
  }

  export type EmpleadosAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which empleados to aggregate.
     */
    where?: empleadosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of empleados to fetch.
     */
    orderBy?: empleadosOrderByWithRelationInput | empleadosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: empleadosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` empleados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` empleados.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned empleados
    **/
    _count?: true | EmpleadosCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EmpleadosAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EmpleadosSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EmpleadosMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EmpleadosMaxAggregateInputType
  }

  export type GetEmpleadosAggregateType<T extends EmpleadosAggregateArgs> = {
        [P in keyof T & keyof AggregateEmpleados]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEmpleados[P]>
      : GetScalarType<T[P], AggregateEmpleados[P]>
  }




  export type empleadosGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: empleadosWhereInput
    orderBy?: empleadosOrderByWithAggregationInput | empleadosOrderByWithAggregationInput[]
    by: EmpleadosScalarFieldEnum[] | EmpleadosScalarFieldEnum
    having?: empleadosScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EmpleadosCountAggregateInputType | true
    _avg?: EmpleadosAvgAggregateInputType
    _sum?: EmpleadosSumAggregateInputType
    _min?: EmpleadosMinAggregateInputType
    _max?: EmpleadosMaxAggregateInputType
  }

  export type EmpleadosGroupByOutputType = {
    id_empleados: bigint
    nombre_completo: string
    cedula: string
    _count: EmpleadosCountAggregateOutputType | null
    _avg: EmpleadosAvgAggregateOutputType | null
    _sum: EmpleadosSumAggregateOutputType | null
    _min: EmpleadosMinAggregateOutputType | null
    _max: EmpleadosMaxAggregateOutputType | null
  }

  type GetEmpleadosGroupByPayload<T extends empleadosGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EmpleadosGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EmpleadosGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EmpleadosGroupByOutputType[P]>
            : GetScalarType<T[P], EmpleadosGroupByOutputType[P]>
        }
      >
    >


  export type empleadosSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_empleados?: boolean
    nombre_completo?: boolean
    cedula?: boolean
    equipos?: boolean | empleados$equiposArgs<ExtArgs>
    _count?: boolean | EmpleadosCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["empleados"]>

  export type empleadosSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_empleados?: boolean
    nombre_completo?: boolean
    cedula?: boolean
  }, ExtArgs["result"]["empleados"]>

  export type empleadosSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_empleados?: boolean
    nombre_completo?: boolean
    cedula?: boolean
  }, ExtArgs["result"]["empleados"]>

  export type empleadosSelectScalar = {
    id_empleados?: boolean
    nombre_completo?: boolean
    cedula?: boolean
  }

  export type empleadosOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_empleados" | "nombre_completo" | "cedula", ExtArgs["result"]["empleados"]>
  export type empleadosInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    equipos?: boolean | empleados$equiposArgs<ExtArgs>
    _count?: boolean | EmpleadosCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type empleadosIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type empleadosIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $empleadosPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "empleados"
    objects: {
      equipos: Prisma.$equiposPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id_empleados: bigint
      nombre_completo: string
      cedula: string
    }, ExtArgs["result"]["empleados"]>
    composites: {}
  }

  type empleadosGetPayload<S extends boolean | null | undefined | empleadosDefaultArgs> = $Result.GetResult<Prisma.$empleadosPayload, S>

  type empleadosCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<empleadosFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EmpleadosCountAggregateInputType | true
    }

  export interface empleadosDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['empleados'], meta: { name: 'empleados' } }
    /**
     * Find zero or one Empleados that matches the filter.
     * @param {empleadosFindUniqueArgs} args - Arguments to find a Empleados
     * @example
     * // Get one Empleados
     * const empleados = await prisma.empleados.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends empleadosFindUniqueArgs>(args: SelectSubset<T, empleadosFindUniqueArgs<ExtArgs>>): Prisma__empleadosClient<$Result.GetResult<Prisma.$empleadosPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Empleados that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {empleadosFindUniqueOrThrowArgs} args - Arguments to find a Empleados
     * @example
     * // Get one Empleados
     * const empleados = await prisma.empleados.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends empleadosFindUniqueOrThrowArgs>(args: SelectSubset<T, empleadosFindUniqueOrThrowArgs<ExtArgs>>): Prisma__empleadosClient<$Result.GetResult<Prisma.$empleadosPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Empleados that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {empleadosFindFirstArgs} args - Arguments to find a Empleados
     * @example
     * // Get one Empleados
     * const empleados = await prisma.empleados.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends empleadosFindFirstArgs>(args?: SelectSubset<T, empleadosFindFirstArgs<ExtArgs>>): Prisma__empleadosClient<$Result.GetResult<Prisma.$empleadosPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Empleados that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {empleadosFindFirstOrThrowArgs} args - Arguments to find a Empleados
     * @example
     * // Get one Empleados
     * const empleados = await prisma.empleados.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends empleadosFindFirstOrThrowArgs>(args?: SelectSubset<T, empleadosFindFirstOrThrowArgs<ExtArgs>>): Prisma__empleadosClient<$Result.GetResult<Prisma.$empleadosPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Empleados that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {empleadosFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Empleados
     * const empleados = await prisma.empleados.findMany()
     * 
     * // Get first 10 Empleados
     * const empleados = await prisma.empleados.findMany({ take: 10 })
     * 
     * // Only select the `id_empleados`
     * const empleadosWithId_empleadosOnly = await prisma.empleados.findMany({ select: { id_empleados: true } })
     * 
     */
    findMany<T extends empleadosFindManyArgs>(args?: SelectSubset<T, empleadosFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$empleadosPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Empleados.
     * @param {empleadosCreateArgs} args - Arguments to create a Empleados.
     * @example
     * // Create one Empleados
     * const Empleados = await prisma.empleados.create({
     *   data: {
     *     // ... data to create a Empleados
     *   }
     * })
     * 
     */
    create<T extends empleadosCreateArgs>(args: SelectSubset<T, empleadosCreateArgs<ExtArgs>>): Prisma__empleadosClient<$Result.GetResult<Prisma.$empleadosPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Empleados.
     * @param {empleadosCreateManyArgs} args - Arguments to create many Empleados.
     * @example
     * // Create many Empleados
     * const empleados = await prisma.empleados.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends empleadosCreateManyArgs>(args?: SelectSubset<T, empleadosCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Empleados and returns the data saved in the database.
     * @param {empleadosCreateManyAndReturnArgs} args - Arguments to create many Empleados.
     * @example
     * // Create many Empleados
     * const empleados = await prisma.empleados.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Empleados and only return the `id_empleados`
     * const empleadosWithId_empleadosOnly = await prisma.empleados.createManyAndReturn({
     *   select: { id_empleados: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends empleadosCreateManyAndReturnArgs>(args?: SelectSubset<T, empleadosCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$empleadosPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Empleados.
     * @param {empleadosDeleteArgs} args - Arguments to delete one Empleados.
     * @example
     * // Delete one Empleados
     * const Empleados = await prisma.empleados.delete({
     *   where: {
     *     // ... filter to delete one Empleados
     *   }
     * })
     * 
     */
    delete<T extends empleadosDeleteArgs>(args: SelectSubset<T, empleadosDeleteArgs<ExtArgs>>): Prisma__empleadosClient<$Result.GetResult<Prisma.$empleadosPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Empleados.
     * @param {empleadosUpdateArgs} args - Arguments to update one Empleados.
     * @example
     * // Update one Empleados
     * const empleados = await prisma.empleados.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends empleadosUpdateArgs>(args: SelectSubset<T, empleadosUpdateArgs<ExtArgs>>): Prisma__empleadosClient<$Result.GetResult<Prisma.$empleadosPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Empleados.
     * @param {empleadosDeleteManyArgs} args - Arguments to filter Empleados to delete.
     * @example
     * // Delete a few Empleados
     * const { count } = await prisma.empleados.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends empleadosDeleteManyArgs>(args?: SelectSubset<T, empleadosDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Empleados.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {empleadosUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Empleados
     * const empleados = await prisma.empleados.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends empleadosUpdateManyArgs>(args: SelectSubset<T, empleadosUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Empleados and returns the data updated in the database.
     * @param {empleadosUpdateManyAndReturnArgs} args - Arguments to update many Empleados.
     * @example
     * // Update many Empleados
     * const empleados = await prisma.empleados.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Empleados and only return the `id_empleados`
     * const empleadosWithId_empleadosOnly = await prisma.empleados.updateManyAndReturn({
     *   select: { id_empleados: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends empleadosUpdateManyAndReturnArgs>(args: SelectSubset<T, empleadosUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$empleadosPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Empleados.
     * @param {empleadosUpsertArgs} args - Arguments to update or create a Empleados.
     * @example
     * // Update or create a Empleados
     * const empleados = await prisma.empleados.upsert({
     *   create: {
     *     // ... data to create a Empleados
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Empleados we want to update
     *   }
     * })
     */
    upsert<T extends empleadosUpsertArgs>(args: SelectSubset<T, empleadosUpsertArgs<ExtArgs>>): Prisma__empleadosClient<$Result.GetResult<Prisma.$empleadosPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Empleados.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {empleadosCountArgs} args - Arguments to filter Empleados to count.
     * @example
     * // Count the number of Empleados
     * const count = await prisma.empleados.count({
     *   where: {
     *     // ... the filter for the Empleados we want to count
     *   }
     * })
    **/
    count<T extends empleadosCountArgs>(
      args?: Subset<T, empleadosCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EmpleadosCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Empleados.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EmpleadosAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EmpleadosAggregateArgs>(args: Subset<T, EmpleadosAggregateArgs>): Prisma.PrismaPromise<GetEmpleadosAggregateType<T>>

    /**
     * Group by Empleados.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {empleadosGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends empleadosGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: empleadosGroupByArgs['orderBy'] }
        : { orderBy?: empleadosGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, empleadosGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEmpleadosGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the empleados model
   */
  readonly fields: empleadosFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for empleados.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__empleadosClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    equipos<T extends empleados$equiposArgs<ExtArgs> = {}>(args?: Subset<T, empleados$equiposArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the empleados model
   */
  interface empleadosFieldRefs {
    readonly id_empleados: FieldRef<"empleados", 'BigInt'>
    readonly nombre_completo: FieldRef<"empleados", 'String'>
    readonly cedula: FieldRef<"empleados", 'String'>
  }
    

  // Custom InputTypes
  /**
   * empleados findUnique
   */
  export type empleadosFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empleados
     */
    select?: empleadosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empleados
     */
    omit?: empleadosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empleadosInclude<ExtArgs> | null
    /**
     * Filter, which empleados to fetch.
     */
    where: empleadosWhereUniqueInput
  }

  /**
   * empleados findUniqueOrThrow
   */
  export type empleadosFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empleados
     */
    select?: empleadosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empleados
     */
    omit?: empleadosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empleadosInclude<ExtArgs> | null
    /**
     * Filter, which empleados to fetch.
     */
    where: empleadosWhereUniqueInput
  }

  /**
   * empleados findFirst
   */
  export type empleadosFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empleados
     */
    select?: empleadosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empleados
     */
    omit?: empleadosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empleadosInclude<ExtArgs> | null
    /**
     * Filter, which empleados to fetch.
     */
    where?: empleadosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of empleados to fetch.
     */
    orderBy?: empleadosOrderByWithRelationInput | empleadosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for empleados.
     */
    cursor?: empleadosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` empleados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` empleados.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of empleados.
     */
    distinct?: EmpleadosScalarFieldEnum | EmpleadosScalarFieldEnum[]
  }

  /**
   * empleados findFirstOrThrow
   */
  export type empleadosFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empleados
     */
    select?: empleadosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empleados
     */
    omit?: empleadosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empleadosInclude<ExtArgs> | null
    /**
     * Filter, which empleados to fetch.
     */
    where?: empleadosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of empleados to fetch.
     */
    orderBy?: empleadosOrderByWithRelationInput | empleadosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for empleados.
     */
    cursor?: empleadosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` empleados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` empleados.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of empleados.
     */
    distinct?: EmpleadosScalarFieldEnum | EmpleadosScalarFieldEnum[]
  }

  /**
   * empleados findMany
   */
  export type empleadosFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empleados
     */
    select?: empleadosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empleados
     */
    omit?: empleadosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empleadosInclude<ExtArgs> | null
    /**
     * Filter, which empleados to fetch.
     */
    where?: empleadosWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of empleados to fetch.
     */
    orderBy?: empleadosOrderByWithRelationInput | empleadosOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing empleados.
     */
    cursor?: empleadosWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` empleados from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` empleados.
     */
    skip?: number
    distinct?: EmpleadosScalarFieldEnum | EmpleadosScalarFieldEnum[]
  }

  /**
   * empleados create
   */
  export type empleadosCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empleados
     */
    select?: empleadosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empleados
     */
    omit?: empleadosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empleadosInclude<ExtArgs> | null
    /**
     * The data needed to create a empleados.
     */
    data: XOR<empleadosCreateInput, empleadosUncheckedCreateInput>
  }

  /**
   * empleados createMany
   */
  export type empleadosCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many empleados.
     */
    data: empleadosCreateManyInput | empleadosCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * empleados createManyAndReturn
   */
  export type empleadosCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empleados
     */
    select?: empleadosSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the empleados
     */
    omit?: empleadosOmit<ExtArgs> | null
    /**
     * The data used to create many empleados.
     */
    data: empleadosCreateManyInput | empleadosCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * empleados update
   */
  export type empleadosUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empleados
     */
    select?: empleadosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empleados
     */
    omit?: empleadosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empleadosInclude<ExtArgs> | null
    /**
     * The data needed to update a empleados.
     */
    data: XOR<empleadosUpdateInput, empleadosUncheckedUpdateInput>
    /**
     * Choose, which empleados to update.
     */
    where: empleadosWhereUniqueInput
  }

  /**
   * empleados updateMany
   */
  export type empleadosUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update empleados.
     */
    data: XOR<empleadosUpdateManyMutationInput, empleadosUncheckedUpdateManyInput>
    /**
     * Filter which empleados to update
     */
    where?: empleadosWhereInput
    /**
     * Limit how many empleados to update.
     */
    limit?: number
  }

  /**
   * empleados updateManyAndReturn
   */
  export type empleadosUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empleados
     */
    select?: empleadosSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the empleados
     */
    omit?: empleadosOmit<ExtArgs> | null
    /**
     * The data used to update empleados.
     */
    data: XOR<empleadosUpdateManyMutationInput, empleadosUncheckedUpdateManyInput>
    /**
     * Filter which empleados to update
     */
    where?: empleadosWhereInput
    /**
     * Limit how many empleados to update.
     */
    limit?: number
  }

  /**
   * empleados upsert
   */
  export type empleadosUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empleados
     */
    select?: empleadosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empleados
     */
    omit?: empleadosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empleadosInclude<ExtArgs> | null
    /**
     * The filter to search for the empleados to update in case it exists.
     */
    where: empleadosWhereUniqueInput
    /**
     * In case the empleados found by the `where` argument doesn't exist, create a new empleados with this data.
     */
    create: XOR<empleadosCreateInput, empleadosUncheckedCreateInput>
    /**
     * In case the empleados was found with the provided `where` argument, update it with this data.
     */
    update: XOR<empleadosUpdateInput, empleadosUncheckedUpdateInput>
  }

  /**
   * empleados delete
   */
  export type empleadosDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empleados
     */
    select?: empleadosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empleados
     */
    omit?: empleadosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empleadosInclude<ExtArgs> | null
    /**
     * Filter which empleados to delete.
     */
    where: empleadosWhereUniqueInput
  }

  /**
   * empleados deleteMany
   */
  export type empleadosDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which empleados to delete
     */
    where?: empleadosWhereInput
    /**
     * Limit how many empleados to delete.
     */
    limit?: number
  }

  /**
   * empleados.equipos
   */
  export type empleados$equiposArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    where?: equiposWhereInput
    orderBy?: equiposOrderByWithRelationInput | equiposOrderByWithRelationInput[]
    cursor?: equiposWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EquiposScalarFieldEnum | EquiposScalarFieldEnum[]
  }

  /**
   * empleados without action
   */
  export type empleadosDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empleados
     */
    select?: empleadosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empleados
     */
    omit?: empleadosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empleadosInclude<ExtArgs> | null
  }


  /**
   * Model equipos
   */

  export type AggregateEquipos = {
    _count: EquiposCountAggregateOutputType | null
    _avg: EquiposAvgAggregateOutputType | null
    _sum: EquiposSumAggregateOutputType | null
    _min: EquiposMinAggregateOutputType | null
    _max: EquiposMaxAggregateOutputType | null
  }

  export type EquiposAvgAggregateOutputType = {
    tipo_id: number | null
    marca_id: number | null
    sede_id: number | null
    empleado_id: number | null
    almacen_id: number | null
  }

  export type EquiposSumAggregateOutputType = {
    tipo_id: bigint | null
    marca_id: bigint | null
    sede_id: bigint | null
    empleado_id: bigint | null
    almacen_id: bigint | null
  }

  export type EquiposMinAggregateOutputType = {
    id_equipos: string | null
    tipo_id: bigint | null
    marca_id: bigint | null
    sede_id: bigint | null
    empleado_id: bigint | null
    modelo: string | null
    serial: string | null
    numero_activo: string | null
    hostname: string | null
    ip_address: string | null
    tipo_ip: string | null
    estado: string | null
    usuario_pc: string | null
    procesador: string | null
    ram: string | null
    disco: string | null
    sistema_operativo: string | null
    observaciones: string | null
    fecha_compra: Date | null
    fecha_registro: Date | null
    fecha_ultima_actualizacion: Date | null
    almacen_id: bigint | null
  }

  export type EquiposMaxAggregateOutputType = {
    id_equipos: string | null
    tipo_id: bigint | null
    marca_id: bigint | null
    sede_id: bigint | null
    empleado_id: bigint | null
    modelo: string | null
    serial: string | null
    numero_activo: string | null
    hostname: string | null
    ip_address: string | null
    tipo_ip: string | null
    estado: string | null
    usuario_pc: string | null
    procesador: string | null
    ram: string | null
    disco: string | null
    sistema_operativo: string | null
    observaciones: string | null
    fecha_compra: Date | null
    fecha_registro: Date | null
    fecha_ultima_actualizacion: Date | null
    almacen_id: bigint | null
  }

  export type EquiposCountAggregateOutputType = {
    id_equipos: number
    tipo_id: number
    marca_id: number
    sede_id: number
    empleado_id: number
    modelo: number
    serial: number
    numero_activo: number
    hostname: number
    ip_address: number
    tipo_ip: number
    estado: number
    usuario_pc: number
    procesador: number
    ram: number
    disco: number
    sistema_operativo: number
    observaciones: number
    fecha_compra: number
    fecha_registro: number
    fecha_ultima_actualizacion: number
    almacen_id: number
    _all: number
  }


  export type EquiposAvgAggregateInputType = {
    tipo_id?: true
    marca_id?: true
    sede_id?: true
    empleado_id?: true
    almacen_id?: true
  }

  export type EquiposSumAggregateInputType = {
    tipo_id?: true
    marca_id?: true
    sede_id?: true
    empleado_id?: true
    almacen_id?: true
  }

  export type EquiposMinAggregateInputType = {
    id_equipos?: true
    tipo_id?: true
    marca_id?: true
    sede_id?: true
    empleado_id?: true
    modelo?: true
    serial?: true
    numero_activo?: true
    hostname?: true
    ip_address?: true
    tipo_ip?: true
    estado?: true
    usuario_pc?: true
    procesador?: true
    ram?: true
    disco?: true
    sistema_operativo?: true
    observaciones?: true
    fecha_compra?: true
    fecha_registro?: true
    fecha_ultima_actualizacion?: true
    almacen_id?: true
  }

  export type EquiposMaxAggregateInputType = {
    id_equipos?: true
    tipo_id?: true
    marca_id?: true
    sede_id?: true
    empleado_id?: true
    modelo?: true
    serial?: true
    numero_activo?: true
    hostname?: true
    ip_address?: true
    tipo_ip?: true
    estado?: true
    usuario_pc?: true
    procesador?: true
    ram?: true
    disco?: true
    sistema_operativo?: true
    observaciones?: true
    fecha_compra?: true
    fecha_registro?: true
    fecha_ultima_actualizacion?: true
    almacen_id?: true
  }

  export type EquiposCountAggregateInputType = {
    id_equipos?: true
    tipo_id?: true
    marca_id?: true
    sede_id?: true
    empleado_id?: true
    modelo?: true
    serial?: true
    numero_activo?: true
    hostname?: true
    ip_address?: true
    tipo_ip?: true
    estado?: true
    usuario_pc?: true
    procesador?: true
    ram?: true
    disco?: true
    sistema_operativo?: true
    observaciones?: true
    fecha_compra?: true
    fecha_registro?: true
    fecha_ultima_actualizacion?: true
    almacen_id?: true
    _all?: true
  }

  export type EquiposAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which equipos to aggregate.
     */
    where?: equiposWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of equipos to fetch.
     */
    orderBy?: equiposOrderByWithRelationInput | equiposOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: equiposWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` equipos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` equipos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned equipos
    **/
    _count?: true | EquiposCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: EquiposAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: EquiposSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: EquiposMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: EquiposMaxAggregateInputType
  }

  export type GetEquiposAggregateType<T extends EquiposAggregateArgs> = {
        [P in keyof T & keyof AggregateEquipos]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateEquipos[P]>
      : GetScalarType<T[P], AggregateEquipos[P]>
  }




  export type equiposGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: equiposWhereInput
    orderBy?: equiposOrderByWithAggregationInput | equiposOrderByWithAggregationInput[]
    by: EquiposScalarFieldEnum[] | EquiposScalarFieldEnum
    having?: equiposScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: EquiposCountAggregateInputType | true
    _avg?: EquiposAvgAggregateInputType
    _sum?: EquiposSumAggregateInputType
    _min?: EquiposMinAggregateInputType
    _max?: EquiposMaxAggregateInputType
  }

  export type EquiposGroupByOutputType = {
    id_equipos: string
    tipo_id: bigint | null
    marca_id: bigint | null
    sede_id: bigint | null
    empleado_id: bigint | null
    modelo: string | null
    serial: string
    numero_activo: string | null
    hostname: string | null
    ip_address: string | null
    tipo_ip: string | null
    estado: string | null
    usuario_pc: string | null
    procesador: string | null
    ram: string | null
    disco: string | null
    sistema_operativo: string | null
    observaciones: string | null
    fecha_compra: Date | null
    fecha_registro: Date | null
    fecha_ultima_actualizacion: Date | null
    almacen_id: bigint | null
    _count: EquiposCountAggregateOutputType | null
    _avg: EquiposAvgAggregateOutputType | null
    _sum: EquiposSumAggregateOutputType | null
    _min: EquiposMinAggregateOutputType | null
    _max: EquiposMaxAggregateOutputType | null
  }

  type GetEquiposGroupByPayload<T extends equiposGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<EquiposGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof EquiposGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], EquiposGroupByOutputType[P]>
            : GetScalarType<T[P], EquiposGroupByOutputType[P]>
        }
      >
    >


  export type equiposSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_equipos?: boolean
    tipo_id?: boolean
    marca_id?: boolean
    sede_id?: boolean
    empleado_id?: boolean
    modelo?: boolean
    serial?: boolean
    numero_activo?: boolean
    hostname?: boolean
    ip_address?: boolean
    tipo_ip?: boolean
    estado?: boolean
    usuario_pc?: boolean
    procesador?: boolean
    ram?: boolean
    disco?: boolean
    sistema_operativo?: boolean
    observaciones?: boolean
    fecha_compra?: boolean
    fecha_registro?: boolean
    fecha_ultima_actualizacion?: boolean
    almacen_id?: boolean
    almacenes?: boolean | equipos$almacenesArgs<ExtArgs>
    empleados?: boolean | equipos$empleadosArgs<ExtArgs>
    marcas?: boolean | equipos$marcasArgs<ExtArgs>
    sedes?: boolean | equipos$sedesArgs<ExtArgs>
    tipos_de_equipos?: boolean | equipos$tipos_de_equiposArgs<ExtArgs>
  }, ExtArgs["result"]["equipos"]>

  export type equiposSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_equipos?: boolean
    tipo_id?: boolean
    marca_id?: boolean
    sede_id?: boolean
    empleado_id?: boolean
    modelo?: boolean
    serial?: boolean
    numero_activo?: boolean
    hostname?: boolean
    ip_address?: boolean
    tipo_ip?: boolean
    estado?: boolean
    usuario_pc?: boolean
    procesador?: boolean
    ram?: boolean
    disco?: boolean
    sistema_operativo?: boolean
    observaciones?: boolean
    fecha_compra?: boolean
    fecha_registro?: boolean
    fecha_ultima_actualizacion?: boolean
    almacen_id?: boolean
    almacenes?: boolean | equipos$almacenesArgs<ExtArgs>
    empleados?: boolean | equipos$empleadosArgs<ExtArgs>
    marcas?: boolean | equipos$marcasArgs<ExtArgs>
    sedes?: boolean | equipos$sedesArgs<ExtArgs>
    tipos_de_equipos?: boolean | equipos$tipos_de_equiposArgs<ExtArgs>
  }, ExtArgs["result"]["equipos"]>

  export type equiposSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_equipos?: boolean
    tipo_id?: boolean
    marca_id?: boolean
    sede_id?: boolean
    empleado_id?: boolean
    modelo?: boolean
    serial?: boolean
    numero_activo?: boolean
    hostname?: boolean
    ip_address?: boolean
    tipo_ip?: boolean
    estado?: boolean
    usuario_pc?: boolean
    procesador?: boolean
    ram?: boolean
    disco?: boolean
    sistema_operativo?: boolean
    observaciones?: boolean
    fecha_compra?: boolean
    fecha_registro?: boolean
    fecha_ultima_actualizacion?: boolean
    almacen_id?: boolean
    almacenes?: boolean | equipos$almacenesArgs<ExtArgs>
    empleados?: boolean | equipos$empleadosArgs<ExtArgs>
    marcas?: boolean | equipos$marcasArgs<ExtArgs>
    sedes?: boolean | equipos$sedesArgs<ExtArgs>
    tipos_de_equipos?: boolean | equipos$tipos_de_equiposArgs<ExtArgs>
  }, ExtArgs["result"]["equipos"]>

  export type equiposSelectScalar = {
    id_equipos?: boolean
    tipo_id?: boolean
    marca_id?: boolean
    sede_id?: boolean
    empleado_id?: boolean
    modelo?: boolean
    serial?: boolean
    numero_activo?: boolean
    hostname?: boolean
    ip_address?: boolean
    tipo_ip?: boolean
    estado?: boolean
    usuario_pc?: boolean
    procesador?: boolean
    ram?: boolean
    disco?: boolean
    sistema_operativo?: boolean
    observaciones?: boolean
    fecha_compra?: boolean
    fecha_registro?: boolean
    fecha_ultima_actualizacion?: boolean
    almacen_id?: boolean
  }

  export type equiposOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_equipos" | "tipo_id" | "marca_id" | "sede_id" | "empleado_id" | "modelo" | "serial" | "numero_activo" | "hostname" | "ip_address" | "tipo_ip" | "estado" | "usuario_pc" | "procesador" | "ram" | "disco" | "sistema_operativo" | "observaciones" | "fecha_compra" | "fecha_registro" | "fecha_ultima_actualizacion" | "almacen_id", ExtArgs["result"]["equipos"]>
  export type equiposInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    almacenes?: boolean | equipos$almacenesArgs<ExtArgs>
    empleados?: boolean | equipos$empleadosArgs<ExtArgs>
    marcas?: boolean | equipos$marcasArgs<ExtArgs>
    sedes?: boolean | equipos$sedesArgs<ExtArgs>
    tipos_de_equipos?: boolean | equipos$tipos_de_equiposArgs<ExtArgs>
  }
  export type equiposIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    almacenes?: boolean | equipos$almacenesArgs<ExtArgs>
    empleados?: boolean | equipos$empleadosArgs<ExtArgs>
    marcas?: boolean | equipos$marcasArgs<ExtArgs>
    sedes?: boolean | equipos$sedesArgs<ExtArgs>
    tipos_de_equipos?: boolean | equipos$tipos_de_equiposArgs<ExtArgs>
  }
  export type equiposIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    almacenes?: boolean | equipos$almacenesArgs<ExtArgs>
    empleados?: boolean | equipos$empleadosArgs<ExtArgs>
    marcas?: boolean | equipos$marcasArgs<ExtArgs>
    sedes?: boolean | equipos$sedesArgs<ExtArgs>
    tipos_de_equipos?: boolean | equipos$tipos_de_equiposArgs<ExtArgs>
  }

  export type $equiposPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "equipos"
    objects: {
      almacenes: Prisma.$almacenesPayload<ExtArgs> | null
      empleados: Prisma.$empleadosPayload<ExtArgs> | null
      marcas: Prisma.$marcasPayload<ExtArgs> | null
      sedes: Prisma.$sedesPayload<ExtArgs> | null
      tipos_de_equipos: Prisma.$tipos_de_equiposPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id_equipos: string
      tipo_id: bigint | null
      marca_id: bigint | null
      sede_id: bigint | null
      empleado_id: bigint | null
      modelo: string | null
      serial: string
      numero_activo: string | null
      hostname: string | null
      ip_address: string | null
      tipo_ip: string | null
      estado: string | null
      usuario_pc: string | null
      procesador: string | null
      ram: string | null
      disco: string | null
      sistema_operativo: string | null
      observaciones: string | null
      fecha_compra: Date | null
      fecha_registro: Date | null
      fecha_ultima_actualizacion: Date | null
      almacen_id: bigint | null
    }, ExtArgs["result"]["equipos"]>
    composites: {}
  }

  type equiposGetPayload<S extends boolean | null | undefined | equiposDefaultArgs> = $Result.GetResult<Prisma.$equiposPayload, S>

  type equiposCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<equiposFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: EquiposCountAggregateInputType | true
    }

  export interface equiposDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['equipos'], meta: { name: 'equipos' } }
    /**
     * Find zero or one Equipos that matches the filter.
     * @param {equiposFindUniqueArgs} args - Arguments to find a Equipos
     * @example
     * // Get one Equipos
     * const equipos = await prisma.equipos.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends equiposFindUniqueArgs>(args: SelectSubset<T, equiposFindUniqueArgs<ExtArgs>>): Prisma__equiposClient<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Equipos that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {equiposFindUniqueOrThrowArgs} args - Arguments to find a Equipos
     * @example
     * // Get one Equipos
     * const equipos = await prisma.equipos.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends equiposFindUniqueOrThrowArgs>(args: SelectSubset<T, equiposFindUniqueOrThrowArgs<ExtArgs>>): Prisma__equiposClient<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Equipos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {equiposFindFirstArgs} args - Arguments to find a Equipos
     * @example
     * // Get one Equipos
     * const equipos = await prisma.equipos.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends equiposFindFirstArgs>(args?: SelectSubset<T, equiposFindFirstArgs<ExtArgs>>): Prisma__equiposClient<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Equipos that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {equiposFindFirstOrThrowArgs} args - Arguments to find a Equipos
     * @example
     * // Get one Equipos
     * const equipos = await prisma.equipos.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends equiposFindFirstOrThrowArgs>(args?: SelectSubset<T, equiposFindFirstOrThrowArgs<ExtArgs>>): Prisma__equiposClient<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Equipos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {equiposFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Equipos
     * const equipos = await prisma.equipos.findMany()
     * 
     * // Get first 10 Equipos
     * const equipos = await prisma.equipos.findMany({ take: 10 })
     * 
     * // Only select the `id_equipos`
     * const equiposWithId_equiposOnly = await prisma.equipos.findMany({ select: { id_equipos: true } })
     * 
     */
    findMany<T extends equiposFindManyArgs>(args?: SelectSubset<T, equiposFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Equipos.
     * @param {equiposCreateArgs} args - Arguments to create a Equipos.
     * @example
     * // Create one Equipos
     * const Equipos = await prisma.equipos.create({
     *   data: {
     *     // ... data to create a Equipos
     *   }
     * })
     * 
     */
    create<T extends equiposCreateArgs>(args: SelectSubset<T, equiposCreateArgs<ExtArgs>>): Prisma__equiposClient<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Equipos.
     * @param {equiposCreateManyArgs} args - Arguments to create many Equipos.
     * @example
     * // Create many Equipos
     * const equipos = await prisma.equipos.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends equiposCreateManyArgs>(args?: SelectSubset<T, equiposCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Equipos and returns the data saved in the database.
     * @param {equiposCreateManyAndReturnArgs} args - Arguments to create many Equipos.
     * @example
     * // Create many Equipos
     * const equipos = await prisma.equipos.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Equipos and only return the `id_equipos`
     * const equiposWithId_equiposOnly = await prisma.equipos.createManyAndReturn({
     *   select: { id_equipos: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends equiposCreateManyAndReturnArgs>(args?: SelectSubset<T, equiposCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Equipos.
     * @param {equiposDeleteArgs} args - Arguments to delete one Equipos.
     * @example
     * // Delete one Equipos
     * const Equipos = await prisma.equipos.delete({
     *   where: {
     *     // ... filter to delete one Equipos
     *   }
     * })
     * 
     */
    delete<T extends equiposDeleteArgs>(args: SelectSubset<T, equiposDeleteArgs<ExtArgs>>): Prisma__equiposClient<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Equipos.
     * @param {equiposUpdateArgs} args - Arguments to update one Equipos.
     * @example
     * // Update one Equipos
     * const equipos = await prisma.equipos.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends equiposUpdateArgs>(args: SelectSubset<T, equiposUpdateArgs<ExtArgs>>): Prisma__equiposClient<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Equipos.
     * @param {equiposDeleteManyArgs} args - Arguments to filter Equipos to delete.
     * @example
     * // Delete a few Equipos
     * const { count } = await prisma.equipos.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends equiposDeleteManyArgs>(args?: SelectSubset<T, equiposDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Equipos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {equiposUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Equipos
     * const equipos = await prisma.equipos.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends equiposUpdateManyArgs>(args: SelectSubset<T, equiposUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Equipos and returns the data updated in the database.
     * @param {equiposUpdateManyAndReturnArgs} args - Arguments to update many Equipos.
     * @example
     * // Update many Equipos
     * const equipos = await prisma.equipos.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Equipos and only return the `id_equipos`
     * const equiposWithId_equiposOnly = await prisma.equipos.updateManyAndReturn({
     *   select: { id_equipos: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends equiposUpdateManyAndReturnArgs>(args: SelectSubset<T, equiposUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Equipos.
     * @param {equiposUpsertArgs} args - Arguments to update or create a Equipos.
     * @example
     * // Update or create a Equipos
     * const equipos = await prisma.equipos.upsert({
     *   create: {
     *     // ... data to create a Equipos
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Equipos we want to update
     *   }
     * })
     */
    upsert<T extends equiposUpsertArgs>(args: SelectSubset<T, equiposUpsertArgs<ExtArgs>>): Prisma__equiposClient<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Equipos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {equiposCountArgs} args - Arguments to filter Equipos to count.
     * @example
     * // Count the number of Equipos
     * const count = await prisma.equipos.count({
     *   where: {
     *     // ... the filter for the Equipos we want to count
     *   }
     * })
    **/
    count<T extends equiposCountArgs>(
      args?: Subset<T, equiposCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], EquiposCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Equipos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {EquiposAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends EquiposAggregateArgs>(args: Subset<T, EquiposAggregateArgs>): Prisma.PrismaPromise<GetEquiposAggregateType<T>>

    /**
     * Group by Equipos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {equiposGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends equiposGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: equiposGroupByArgs['orderBy'] }
        : { orderBy?: equiposGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, equiposGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEquiposGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the equipos model
   */
  readonly fields: equiposFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for equipos.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__equiposClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    almacenes<T extends equipos$almacenesArgs<ExtArgs> = {}>(args?: Subset<T, equipos$almacenesArgs<ExtArgs>>): Prisma__almacenesClient<$Result.GetResult<Prisma.$almacenesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    empleados<T extends equipos$empleadosArgs<ExtArgs> = {}>(args?: Subset<T, equipos$empleadosArgs<ExtArgs>>): Prisma__empleadosClient<$Result.GetResult<Prisma.$empleadosPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    marcas<T extends equipos$marcasArgs<ExtArgs> = {}>(args?: Subset<T, equipos$marcasArgs<ExtArgs>>): Prisma__marcasClient<$Result.GetResult<Prisma.$marcasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    sedes<T extends equipos$sedesArgs<ExtArgs> = {}>(args?: Subset<T, equipos$sedesArgs<ExtArgs>>): Prisma__sedesClient<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    tipos_de_equipos<T extends equipos$tipos_de_equiposArgs<ExtArgs> = {}>(args?: Subset<T, equipos$tipos_de_equiposArgs<ExtArgs>>): Prisma__tipos_de_equiposClient<$Result.GetResult<Prisma.$tipos_de_equiposPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the equipos model
   */
  interface equiposFieldRefs {
    readonly id_equipos: FieldRef<"equipos", 'String'>
    readonly tipo_id: FieldRef<"equipos", 'BigInt'>
    readonly marca_id: FieldRef<"equipos", 'BigInt'>
    readonly sede_id: FieldRef<"equipos", 'BigInt'>
    readonly empleado_id: FieldRef<"equipos", 'BigInt'>
    readonly modelo: FieldRef<"equipos", 'String'>
    readonly serial: FieldRef<"equipos", 'String'>
    readonly numero_activo: FieldRef<"equipos", 'String'>
    readonly hostname: FieldRef<"equipos", 'String'>
    readonly ip_address: FieldRef<"equipos", 'String'>
    readonly tipo_ip: FieldRef<"equipos", 'String'>
    readonly estado: FieldRef<"equipos", 'String'>
    readonly usuario_pc: FieldRef<"equipos", 'String'>
    readonly procesador: FieldRef<"equipos", 'String'>
    readonly ram: FieldRef<"equipos", 'String'>
    readonly disco: FieldRef<"equipos", 'String'>
    readonly sistema_operativo: FieldRef<"equipos", 'String'>
    readonly observaciones: FieldRef<"equipos", 'String'>
    readonly fecha_compra: FieldRef<"equipos", 'DateTime'>
    readonly fecha_registro: FieldRef<"equipos", 'DateTime'>
    readonly fecha_ultima_actualizacion: FieldRef<"equipos", 'DateTime'>
    readonly almacen_id: FieldRef<"equipos", 'BigInt'>
  }
    

  // Custom InputTypes
  /**
   * equipos findUnique
   */
  export type equiposFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    /**
     * Filter, which equipos to fetch.
     */
    where: equiposWhereUniqueInput
  }

  /**
   * equipos findUniqueOrThrow
   */
  export type equiposFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    /**
     * Filter, which equipos to fetch.
     */
    where: equiposWhereUniqueInput
  }

  /**
   * equipos findFirst
   */
  export type equiposFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    /**
     * Filter, which equipos to fetch.
     */
    where?: equiposWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of equipos to fetch.
     */
    orderBy?: equiposOrderByWithRelationInput | equiposOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for equipos.
     */
    cursor?: equiposWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` equipos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` equipos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of equipos.
     */
    distinct?: EquiposScalarFieldEnum | EquiposScalarFieldEnum[]
  }

  /**
   * equipos findFirstOrThrow
   */
  export type equiposFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    /**
     * Filter, which equipos to fetch.
     */
    where?: equiposWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of equipos to fetch.
     */
    orderBy?: equiposOrderByWithRelationInput | equiposOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for equipos.
     */
    cursor?: equiposWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` equipos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` equipos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of equipos.
     */
    distinct?: EquiposScalarFieldEnum | EquiposScalarFieldEnum[]
  }

  /**
   * equipos findMany
   */
  export type equiposFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    /**
     * Filter, which equipos to fetch.
     */
    where?: equiposWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of equipos to fetch.
     */
    orderBy?: equiposOrderByWithRelationInput | equiposOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing equipos.
     */
    cursor?: equiposWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` equipos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` equipos.
     */
    skip?: number
    distinct?: EquiposScalarFieldEnum | EquiposScalarFieldEnum[]
  }

  /**
   * equipos create
   */
  export type equiposCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    /**
     * The data needed to create a equipos.
     */
    data: XOR<equiposCreateInput, equiposUncheckedCreateInput>
  }

  /**
   * equipos createMany
   */
  export type equiposCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many equipos.
     */
    data: equiposCreateManyInput | equiposCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * equipos createManyAndReturn
   */
  export type equiposCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * The data used to create many equipos.
     */
    data: equiposCreateManyInput | equiposCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * equipos update
   */
  export type equiposUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    /**
     * The data needed to update a equipos.
     */
    data: XOR<equiposUpdateInput, equiposUncheckedUpdateInput>
    /**
     * Choose, which equipos to update.
     */
    where: equiposWhereUniqueInput
  }

  /**
   * equipos updateMany
   */
  export type equiposUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update equipos.
     */
    data: XOR<equiposUpdateManyMutationInput, equiposUncheckedUpdateManyInput>
    /**
     * Filter which equipos to update
     */
    where?: equiposWhereInput
    /**
     * Limit how many equipos to update.
     */
    limit?: number
  }

  /**
   * equipos updateManyAndReturn
   */
  export type equiposUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * The data used to update equipos.
     */
    data: XOR<equiposUpdateManyMutationInput, equiposUncheckedUpdateManyInput>
    /**
     * Filter which equipos to update
     */
    where?: equiposWhereInput
    /**
     * Limit how many equipos to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * equipos upsert
   */
  export type equiposUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    /**
     * The filter to search for the equipos to update in case it exists.
     */
    where: equiposWhereUniqueInput
    /**
     * In case the equipos found by the `where` argument doesn't exist, create a new equipos with this data.
     */
    create: XOR<equiposCreateInput, equiposUncheckedCreateInput>
    /**
     * In case the equipos was found with the provided `where` argument, update it with this data.
     */
    update: XOR<equiposUpdateInput, equiposUncheckedUpdateInput>
  }

  /**
   * equipos delete
   */
  export type equiposDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    /**
     * Filter which equipos to delete.
     */
    where: equiposWhereUniqueInput
  }

  /**
   * equipos deleteMany
   */
  export type equiposDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which equipos to delete
     */
    where?: equiposWhereInput
    /**
     * Limit how many equipos to delete.
     */
    limit?: number
  }

  /**
   * equipos.almacenes
   */
  export type equipos$almacenesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesInclude<ExtArgs> | null
    where?: almacenesWhereInput
  }

  /**
   * equipos.empleados
   */
  export type equipos$empleadosArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empleados
     */
    select?: empleadosSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empleados
     */
    omit?: empleadosOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empleadosInclude<ExtArgs> | null
    where?: empleadosWhereInput
  }

  /**
   * equipos.marcas
   */
  export type equipos$marcasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the marcas
     */
    select?: marcasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the marcas
     */
    omit?: marcasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: marcasInclude<ExtArgs> | null
    where?: marcasWhereInput
  }

  /**
   * equipos.sedes
   */
  export type equipos$sedesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesInclude<ExtArgs> | null
    where?: sedesWhereInput
  }

  /**
   * equipos.tipos_de_equipos
   */
  export type equipos$tipos_de_equiposArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipos_de_equipos
     */
    select?: tipos_de_equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tipos_de_equipos
     */
    omit?: tipos_de_equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tipos_de_equiposInclude<ExtArgs> | null
    where?: tipos_de_equiposWhereInput
  }

  /**
   * equipos without action
   */
  export type equiposDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
  }


  /**
   * Model marcas
   */

  export type AggregateMarcas = {
    _count: MarcasCountAggregateOutputType | null
    _avg: MarcasAvgAggregateOutputType | null
    _sum: MarcasSumAggregateOutputType | null
    _min: MarcasMinAggregateOutputType | null
    _max: MarcasMaxAggregateOutputType | null
  }

  export type MarcasAvgAggregateOutputType = {
    id_marca: number | null
  }

  export type MarcasSumAggregateOutputType = {
    id_marca: bigint | null
  }

  export type MarcasMinAggregateOutputType = {
    id_marca: bigint | null
    nombre: string | null
  }

  export type MarcasMaxAggregateOutputType = {
    id_marca: bigint | null
    nombre: string | null
  }

  export type MarcasCountAggregateOutputType = {
    id_marca: number
    nombre: number
    _all: number
  }


  export type MarcasAvgAggregateInputType = {
    id_marca?: true
  }

  export type MarcasSumAggregateInputType = {
    id_marca?: true
  }

  export type MarcasMinAggregateInputType = {
    id_marca?: true
    nombre?: true
  }

  export type MarcasMaxAggregateInputType = {
    id_marca?: true
    nombre?: true
  }

  export type MarcasCountAggregateInputType = {
    id_marca?: true
    nombre?: true
    _all?: true
  }

  export type MarcasAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which marcas to aggregate.
     */
    where?: marcasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of marcas to fetch.
     */
    orderBy?: marcasOrderByWithRelationInput | marcasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: marcasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` marcas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` marcas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned marcas
    **/
    _count?: true | MarcasCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MarcasAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MarcasSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MarcasMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MarcasMaxAggregateInputType
  }

  export type GetMarcasAggregateType<T extends MarcasAggregateArgs> = {
        [P in keyof T & keyof AggregateMarcas]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMarcas[P]>
      : GetScalarType<T[P], AggregateMarcas[P]>
  }




  export type marcasGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: marcasWhereInput
    orderBy?: marcasOrderByWithAggregationInput | marcasOrderByWithAggregationInput[]
    by: MarcasScalarFieldEnum[] | MarcasScalarFieldEnum
    having?: marcasScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MarcasCountAggregateInputType | true
    _avg?: MarcasAvgAggregateInputType
    _sum?: MarcasSumAggregateInputType
    _min?: MarcasMinAggregateInputType
    _max?: MarcasMaxAggregateInputType
  }

  export type MarcasGroupByOutputType = {
    id_marca: bigint
    nombre: string
    _count: MarcasCountAggregateOutputType | null
    _avg: MarcasAvgAggregateOutputType | null
    _sum: MarcasSumAggregateOutputType | null
    _min: MarcasMinAggregateOutputType | null
    _max: MarcasMaxAggregateOutputType | null
  }

  type GetMarcasGroupByPayload<T extends marcasGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MarcasGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MarcasGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MarcasGroupByOutputType[P]>
            : GetScalarType<T[P], MarcasGroupByOutputType[P]>
        }
      >
    >


  export type marcasSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_marca?: boolean
    nombre?: boolean
    equipos?: boolean | marcas$equiposArgs<ExtArgs>
    _count?: boolean | MarcasCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["marcas"]>

  export type marcasSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_marca?: boolean
    nombre?: boolean
  }, ExtArgs["result"]["marcas"]>

  export type marcasSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_marca?: boolean
    nombre?: boolean
  }, ExtArgs["result"]["marcas"]>

  export type marcasSelectScalar = {
    id_marca?: boolean
    nombre?: boolean
  }

  export type marcasOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_marca" | "nombre", ExtArgs["result"]["marcas"]>
  export type marcasInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    equipos?: boolean | marcas$equiposArgs<ExtArgs>
    _count?: boolean | MarcasCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type marcasIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type marcasIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $marcasPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "marcas"
    objects: {
      equipos: Prisma.$equiposPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id_marca: bigint
      nombre: string
    }, ExtArgs["result"]["marcas"]>
    composites: {}
  }

  type marcasGetPayload<S extends boolean | null | undefined | marcasDefaultArgs> = $Result.GetResult<Prisma.$marcasPayload, S>

  type marcasCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<marcasFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: MarcasCountAggregateInputType | true
    }

  export interface marcasDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['marcas'], meta: { name: 'marcas' } }
    /**
     * Find zero or one Marcas that matches the filter.
     * @param {marcasFindUniqueArgs} args - Arguments to find a Marcas
     * @example
     * // Get one Marcas
     * const marcas = await prisma.marcas.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends marcasFindUniqueArgs>(args: SelectSubset<T, marcasFindUniqueArgs<ExtArgs>>): Prisma__marcasClient<$Result.GetResult<Prisma.$marcasPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Marcas that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {marcasFindUniqueOrThrowArgs} args - Arguments to find a Marcas
     * @example
     * // Get one Marcas
     * const marcas = await prisma.marcas.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends marcasFindUniqueOrThrowArgs>(args: SelectSubset<T, marcasFindUniqueOrThrowArgs<ExtArgs>>): Prisma__marcasClient<$Result.GetResult<Prisma.$marcasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Marcas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {marcasFindFirstArgs} args - Arguments to find a Marcas
     * @example
     * // Get one Marcas
     * const marcas = await prisma.marcas.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends marcasFindFirstArgs>(args?: SelectSubset<T, marcasFindFirstArgs<ExtArgs>>): Prisma__marcasClient<$Result.GetResult<Prisma.$marcasPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Marcas that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {marcasFindFirstOrThrowArgs} args - Arguments to find a Marcas
     * @example
     * // Get one Marcas
     * const marcas = await prisma.marcas.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends marcasFindFirstOrThrowArgs>(args?: SelectSubset<T, marcasFindFirstOrThrowArgs<ExtArgs>>): Prisma__marcasClient<$Result.GetResult<Prisma.$marcasPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Marcas that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {marcasFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Marcas
     * const marcas = await prisma.marcas.findMany()
     * 
     * // Get first 10 Marcas
     * const marcas = await prisma.marcas.findMany({ take: 10 })
     * 
     * // Only select the `id_marca`
     * const marcasWithId_marcaOnly = await prisma.marcas.findMany({ select: { id_marca: true } })
     * 
     */
    findMany<T extends marcasFindManyArgs>(args?: SelectSubset<T, marcasFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$marcasPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Marcas.
     * @param {marcasCreateArgs} args - Arguments to create a Marcas.
     * @example
     * // Create one Marcas
     * const Marcas = await prisma.marcas.create({
     *   data: {
     *     // ... data to create a Marcas
     *   }
     * })
     * 
     */
    create<T extends marcasCreateArgs>(args: SelectSubset<T, marcasCreateArgs<ExtArgs>>): Prisma__marcasClient<$Result.GetResult<Prisma.$marcasPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Marcas.
     * @param {marcasCreateManyArgs} args - Arguments to create many Marcas.
     * @example
     * // Create many Marcas
     * const marcas = await prisma.marcas.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends marcasCreateManyArgs>(args?: SelectSubset<T, marcasCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Marcas and returns the data saved in the database.
     * @param {marcasCreateManyAndReturnArgs} args - Arguments to create many Marcas.
     * @example
     * // Create many Marcas
     * const marcas = await prisma.marcas.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Marcas and only return the `id_marca`
     * const marcasWithId_marcaOnly = await prisma.marcas.createManyAndReturn({
     *   select: { id_marca: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends marcasCreateManyAndReturnArgs>(args?: SelectSubset<T, marcasCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$marcasPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Marcas.
     * @param {marcasDeleteArgs} args - Arguments to delete one Marcas.
     * @example
     * // Delete one Marcas
     * const Marcas = await prisma.marcas.delete({
     *   where: {
     *     // ... filter to delete one Marcas
     *   }
     * })
     * 
     */
    delete<T extends marcasDeleteArgs>(args: SelectSubset<T, marcasDeleteArgs<ExtArgs>>): Prisma__marcasClient<$Result.GetResult<Prisma.$marcasPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Marcas.
     * @param {marcasUpdateArgs} args - Arguments to update one Marcas.
     * @example
     * // Update one Marcas
     * const marcas = await prisma.marcas.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends marcasUpdateArgs>(args: SelectSubset<T, marcasUpdateArgs<ExtArgs>>): Prisma__marcasClient<$Result.GetResult<Prisma.$marcasPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Marcas.
     * @param {marcasDeleteManyArgs} args - Arguments to filter Marcas to delete.
     * @example
     * // Delete a few Marcas
     * const { count } = await prisma.marcas.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends marcasDeleteManyArgs>(args?: SelectSubset<T, marcasDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Marcas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {marcasUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Marcas
     * const marcas = await prisma.marcas.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends marcasUpdateManyArgs>(args: SelectSubset<T, marcasUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Marcas and returns the data updated in the database.
     * @param {marcasUpdateManyAndReturnArgs} args - Arguments to update many Marcas.
     * @example
     * // Update many Marcas
     * const marcas = await prisma.marcas.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Marcas and only return the `id_marca`
     * const marcasWithId_marcaOnly = await prisma.marcas.updateManyAndReturn({
     *   select: { id_marca: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends marcasUpdateManyAndReturnArgs>(args: SelectSubset<T, marcasUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$marcasPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Marcas.
     * @param {marcasUpsertArgs} args - Arguments to update or create a Marcas.
     * @example
     * // Update or create a Marcas
     * const marcas = await prisma.marcas.upsert({
     *   create: {
     *     // ... data to create a Marcas
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Marcas we want to update
     *   }
     * })
     */
    upsert<T extends marcasUpsertArgs>(args: SelectSubset<T, marcasUpsertArgs<ExtArgs>>): Prisma__marcasClient<$Result.GetResult<Prisma.$marcasPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Marcas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {marcasCountArgs} args - Arguments to filter Marcas to count.
     * @example
     * // Count the number of Marcas
     * const count = await prisma.marcas.count({
     *   where: {
     *     // ... the filter for the Marcas we want to count
     *   }
     * })
    **/
    count<T extends marcasCountArgs>(
      args?: Subset<T, marcasCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MarcasCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Marcas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MarcasAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MarcasAggregateArgs>(args: Subset<T, MarcasAggregateArgs>): Prisma.PrismaPromise<GetMarcasAggregateType<T>>

    /**
     * Group by Marcas.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {marcasGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends marcasGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: marcasGroupByArgs['orderBy'] }
        : { orderBy?: marcasGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, marcasGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMarcasGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the marcas model
   */
  readonly fields: marcasFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for marcas.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__marcasClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    equipos<T extends marcas$equiposArgs<ExtArgs> = {}>(args?: Subset<T, marcas$equiposArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the marcas model
   */
  interface marcasFieldRefs {
    readonly id_marca: FieldRef<"marcas", 'BigInt'>
    readonly nombre: FieldRef<"marcas", 'String'>
  }
    

  // Custom InputTypes
  /**
   * marcas findUnique
   */
  export type marcasFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the marcas
     */
    select?: marcasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the marcas
     */
    omit?: marcasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: marcasInclude<ExtArgs> | null
    /**
     * Filter, which marcas to fetch.
     */
    where: marcasWhereUniqueInput
  }

  /**
   * marcas findUniqueOrThrow
   */
  export type marcasFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the marcas
     */
    select?: marcasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the marcas
     */
    omit?: marcasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: marcasInclude<ExtArgs> | null
    /**
     * Filter, which marcas to fetch.
     */
    where: marcasWhereUniqueInput
  }

  /**
   * marcas findFirst
   */
  export type marcasFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the marcas
     */
    select?: marcasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the marcas
     */
    omit?: marcasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: marcasInclude<ExtArgs> | null
    /**
     * Filter, which marcas to fetch.
     */
    where?: marcasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of marcas to fetch.
     */
    orderBy?: marcasOrderByWithRelationInput | marcasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for marcas.
     */
    cursor?: marcasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` marcas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` marcas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of marcas.
     */
    distinct?: MarcasScalarFieldEnum | MarcasScalarFieldEnum[]
  }

  /**
   * marcas findFirstOrThrow
   */
  export type marcasFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the marcas
     */
    select?: marcasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the marcas
     */
    omit?: marcasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: marcasInclude<ExtArgs> | null
    /**
     * Filter, which marcas to fetch.
     */
    where?: marcasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of marcas to fetch.
     */
    orderBy?: marcasOrderByWithRelationInput | marcasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for marcas.
     */
    cursor?: marcasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` marcas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` marcas.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of marcas.
     */
    distinct?: MarcasScalarFieldEnum | MarcasScalarFieldEnum[]
  }

  /**
   * marcas findMany
   */
  export type marcasFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the marcas
     */
    select?: marcasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the marcas
     */
    omit?: marcasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: marcasInclude<ExtArgs> | null
    /**
     * Filter, which marcas to fetch.
     */
    where?: marcasWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of marcas to fetch.
     */
    orderBy?: marcasOrderByWithRelationInput | marcasOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing marcas.
     */
    cursor?: marcasWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` marcas from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` marcas.
     */
    skip?: number
    distinct?: MarcasScalarFieldEnum | MarcasScalarFieldEnum[]
  }

  /**
   * marcas create
   */
  export type marcasCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the marcas
     */
    select?: marcasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the marcas
     */
    omit?: marcasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: marcasInclude<ExtArgs> | null
    /**
     * The data needed to create a marcas.
     */
    data: XOR<marcasCreateInput, marcasUncheckedCreateInput>
  }

  /**
   * marcas createMany
   */
  export type marcasCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many marcas.
     */
    data: marcasCreateManyInput | marcasCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * marcas createManyAndReturn
   */
  export type marcasCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the marcas
     */
    select?: marcasSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the marcas
     */
    omit?: marcasOmit<ExtArgs> | null
    /**
     * The data used to create many marcas.
     */
    data: marcasCreateManyInput | marcasCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * marcas update
   */
  export type marcasUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the marcas
     */
    select?: marcasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the marcas
     */
    omit?: marcasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: marcasInclude<ExtArgs> | null
    /**
     * The data needed to update a marcas.
     */
    data: XOR<marcasUpdateInput, marcasUncheckedUpdateInput>
    /**
     * Choose, which marcas to update.
     */
    where: marcasWhereUniqueInput
  }

  /**
   * marcas updateMany
   */
  export type marcasUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update marcas.
     */
    data: XOR<marcasUpdateManyMutationInput, marcasUncheckedUpdateManyInput>
    /**
     * Filter which marcas to update
     */
    where?: marcasWhereInput
    /**
     * Limit how many marcas to update.
     */
    limit?: number
  }

  /**
   * marcas updateManyAndReturn
   */
  export type marcasUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the marcas
     */
    select?: marcasSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the marcas
     */
    omit?: marcasOmit<ExtArgs> | null
    /**
     * The data used to update marcas.
     */
    data: XOR<marcasUpdateManyMutationInput, marcasUncheckedUpdateManyInput>
    /**
     * Filter which marcas to update
     */
    where?: marcasWhereInput
    /**
     * Limit how many marcas to update.
     */
    limit?: number
  }

  /**
   * marcas upsert
   */
  export type marcasUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the marcas
     */
    select?: marcasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the marcas
     */
    omit?: marcasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: marcasInclude<ExtArgs> | null
    /**
     * The filter to search for the marcas to update in case it exists.
     */
    where: marcasWhereUniqueInput
    /**
     * In case the marcas found by the `where` argument doesn't exist, create a new marcas with this data.
     */
    create: XOR<marcasCreateInput, marcasUncheckedCreateInput>
    /**
     * In case the marcas was found with the provided `where` argument, update it with this data.
     */
    update: XOR<marcasUpdateInput, marcasUncheckedUpdateInput>
  }

  /**
   * marcas delete
   */
  export type marcasDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the marcas
     */
    select?: marcasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the marcas
     */
    omit?: marcasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: marcasInclude<ExtArgs> | null
    /**
     * Filter which marcas to delete.
     */
    where: marcasWhereUniqueInput
  }

  /**
   * marcas deleteMany
   */
  export type marcasDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which marcas to delete
     */
    where?: marcasWhereInput
    /**
     * Limit how many marcas to delete.
     */
    limit?: number
  }

  /**
   * marcas.equipos
   */
  export type marcas$equiposArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    where?: equiposWhereInput
    orderBy?: equiposOrderByWithRelationInput | equiposOrderByWithRelationInput[]
    cursor?: equiposWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EquiposScalarFieldEnum | EquiposScalarFieldEnum[]
  }

  /**
   * marcas without action
   */
  export type marcasDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the marcas
     */
    select?: marcasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the marcas
     */
    omit?: marcasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: marcasInclude<ExtArgs> | null
  }


  /**
   * Model sedes
   */

  export type AggregateSedes = {
    _count: SedesCountAggregateOutputType | null
    _avg: SedesAvgAggregateOutputType | null
    _sum: SedesSumAggregateOutputType | null
    _min: SedesMinAggregateOutputType | null
    _max: SedesMaxAggregateOutputType | null
  }

  export type SedesAvgAggregateOutputType = {
    id_sedes: number | null
    empresa_id: number | null
  }

  export type SedesSumAggregateOutputType = {
    id_sedes: bigint | null
    empresa_id: bigint | null
  }

  export type SedesMinAggregateOutputType = {
    id_sedes: bigint | null
    nombre: string | null
    departamento: string | null
    localidad: string | null
    activo: boolean | null
    codigo_sede: string | null
    direccion: string | null
    empresa_id: bigint | null
    fecha_creacion: Date | null
    telefono: string | null
  }

  export type SedesMaxAggregateOutputType = {
    id_sedes: bigint | null
    nombre: string | null
    departamento: string | null
    localidad: string | null
    activo: boolean | null
    codigo_sede: string | null
    direccion: string | null
    empresa_id: bigint | null
    fecha_creacion: Date | null
    telefono: string | null
  }

  export type SedesCountAggregateOutputType = {
    id_sedes: number
    nombre: number
    departamento: number
    localidad: number
    activo: number
    codigo_sede: number
    direccion: number
    empresa_id: number
    fecha_creacion: number
    telefono: number
    _all: number
  }


  export type SedesAvgAggregateInputType = {
    id_sedes?: true
    empresa_id?: true
  }

  export type SedesSumAggregateInputType = {
    id_sedes?: true
    empresa_id?: true
  }

  export type SedesMinAggregateInputType = {
    id_sedes?: true
    nombre?: true
    departamento?: true
    localidad?: true
    activo?: true
    codigo_sede?: true
    direccion?: true
    empresa_id?: true
    fecha_creacion?: true
    telefono?: true
  }

  export type SedesMaxAggregateInputType = {
    id_sedes?: true
    nombre?: true
    departamento?: true
    localidad?: true
    activo?: true
    codigo_sede?: true
    direccion?: true
    empresa_id?: true
    fecha_creacion?: true
    telefono?: true
  }

  export type SedesCountAggregateInputType = {
    id_sedes?: true
    nombre?: true
    departamento?: true
    localidad?: true
    activo?: true
    codigo_sede?: true
    direccion?: true
    empresa_id?: true
    fecha_creacion?: true
    telefono?: true
    _all?: true
  }

  export type SedesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which sedes to aggregate.
     */
    where?: sedesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sedes to fetch.
     */
    orderBy?: sedesOrderByWithRelationInput | sedesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: sedesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sedes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sedes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned sedes
    **/
    _count?: true | SedesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SedesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SedesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SedesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SedesMaxAggregateInputType
  }

  export type GetSedesAggregateType<T extends SedesAggregateArgs> = {
        [P in keyof T & keyof AggregateSedes]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSedes[P]>
      : GetScalarType<T[P], AggregateSedes[P]>
  }




  export type sedesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: sedesWhereInput
    orderBy?: sedesOrderByWithAggregationInput | sedesOrderByWithAggregationInput[]
    by: SedesScalarFieldEnum[] | SedesScalarFieldEnum
    having?: sedesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SedesCountAggregateInputType | true
    _avg?: SedesAvgAggregateInputType
    _sum?: SedesSumAggregateInputType
    _min?: SedesMinAggregateInputType
    _max?: SedesMaxAggregateInputType
  }

  export type SedesGroupByOutputType = {
    id_sedes: bigint
    nombre: string
    departamento: string
    localidad: string | null
    activo: boolean
    codigo_sede: string | null
    direccion: string | null
    empresa_id: bigint | null
    fecha_creacion: Date
    telefono: string | null
    _count: SedesCountAggregateOutputType | null
    _avg: SedesAvgAggregateOutputType | null
    _sum: SedesSumAggregateOutputType | null
    _min: SedesMinAggregateOutputType | null
    _max: SedesMaxAggregateOutputType | null
  }

  type GetSedesGroupByPayload<T extends sedesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SedesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SedesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SedesGroupByOutputType[P]>
            : GetScalarType<T[P], SedesGroupByOutputType[P]>
        }
      >
    >


  export type sedesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_sedes?: boolean
    nombre?: boolean
    departamento?: boolean
    localidad?: boolean
    activo?: boolean
    codigo_sede?: boolean
    direccion?: boolean
    empresa_id?: boolean
    fecha_creacion?: boolean
    telefono?: boolean
    almacenes?: boolean | sedes$almacenesArgs<ExtArgs>
    equipos?: boolean | sedes$equiposArgs<ExtArgs>
    empresas?: boolean | sedes$empresasArgs<ExtArgs>
    _count?: boolean | SedesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["sedes"]>

  export type sedesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_sedes?: boolean
    nombre?: boolean
    departamento?: boolean
    localidad?: boolean
    activo?: boolean
    codigo_sede?: boolean
    direccion?: boolean
    empresa_id?: boolean
    fecha_creacion?: boolean
    telefono?: boolean
    empresas?: boolean | sedes$empresasArgs<ExtArgs>
  }, ExtArgs["result"]["sedes"]>

  export type sedesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_sedes?: boolean
    nombre?: boolean
    departamento?: boolean
    localidad?: boolean
    activo?: boolean
    codigo_sede?: boolean
    direccion?: boolean
    empresa_id?: boolean
    fecha_creacion?: boolean
    telefono?: boolean
    empresas?: boolean | sedes$empresasArgs<ExtArgs>
  }, ExtArgs["result"]["sedes"]>

  export type sedesSelectScalar = {
    id_sedes?: boolean
    nombre?: boolean
    departamento?: boolean
    localidad?: boolean
    activo?: boolean
    codigo_sede?: boolean
    direccion?: boolean
    empresa_id?: boolean
    fecha_creacion?: boolean
    telefono?: boolean
  }

  export type sedesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_sedes" | "nombre" | "departamento" | "localidad" | "activo" | "codigo_sede" | "direccion" | "empresa_id" | "fecha_creacion" | "telefono", ExtArgs["result"]["sedes"]>
  export type sedesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    almacenes?: boolean | sedes$almacenesArgs<ExtArgs>
    equipos?: boolean | sedes$equiposArgs<ExtArgs>
    empresas?: boolean | sedes$empresasArgs<ExtArgs>
    _count?: boolean | SedesCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type sedesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    empresas?: boolean | sedes$empresasArgs<ExtArgs>
  }
  export type sedesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    empresas?: boolean | sedes$empresasArgs<ExtArgs>
  }

  export type $sedesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "sedes"
    objects: {
      almacenes: Prisma.$almacenesPayload<ExtArgs>[]
      equipos: Prisma.$equiposPayload<ExtArgs>[]
      empresas: Prisma.$empresasPayload<ExtArgs> | null
    }
    scalars: $Extensions.GetPayloadResult<{
      id_sedes: bigint
      nombre: string
      departamento: string
      localidad: string | null
      activo: boolean
      codigo_sede: string | null
      direccion: string | null
      empresa_id: bigint | null
      fecha_creacion: Date
      telefono: string | null
    }, ExtArgs["result"]["sedes"]>
    composites: {}
  }

  type sedesGetPayload<S extends boolean | null | undefined | sedesDefaultArgs> = $Result.GetResult<Prisma.$sedesPayload, S>

  type sedesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<sedesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: SedesCountAggregateInputType | true
    }

  export interface sedesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['sedes'], meta: { name: 'sedes' } }
    /**
     * Find zero or one Sedes that matches the filter.
     * @param {sedesFindUniqueArgs} args - Arguments to find a Sedes
     * @example
     * // Get one Sedes
     * const sedes = await prisma.sedes.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends sedesFindUniqueArgs>(args: SelectSubset<T, sedesFindUniqueArgs<ExtArgs>>): Prisma__sedesClient<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Sedes that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {sedesFindUniqueOrThrowArgs} args - Arguments to find a Sedes
     * @example
     * // Get one Sedes
     * const sedes = await prisma.sedes.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends sedesFindUniqueOrThrowArgs>(args: SelectSubset<T, sedesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__sedesClient<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Sedes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sedesFindFirstArgs} args - Arguments to find a Sedes
     * @example
     * // Get one Sedes
     * const sedes = await prisma.sedes.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends sedesFindFirstArgs>(args?: SelectSubset<T, sedesFindFirstArgs<ExtArgs>>): Prisma__sedesClient<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Sedes that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sedesFindFirstOrThrowArgs} args - Arguments to find a Sedes
     * @example
     * // Get one Sedes
     * const sedes = await prisma.sedes.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends sedesFindFirstOrThrowArgs>(args?: SelectSubset<T, sedesFindFirstOrThrowArgs<ExtArgs>>): Prisma__sedesClient<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Sedes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sedesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Sedes
     * const sedes = await prisma.sedes.findMany()
     * 
     * // Get first 10 Sedes
     * const sedes = await prisma.sedes.findMany({ take: 10 })
     * 
     * // Only select the `id_sedes`
     * const sedesWithId_sedesOnly = await prisma.sedes.findMany({ select: { id_sedes: true } })
     * 
     */
    findMany<T extends sedesFindManyArgs>(args?: SelectSubset<T, sedesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Sedes.
     * @param {sedesCreateArgs} args - Arguments to create a Sedes.
     * @example
     * // Create one Sedes
     * const Sedes = await prisma.sedes.create({
     *   data: {
     *     // ... data to create a Sedes
     *   }
     * })
     * 
     */
    create<T extends sedesCreateArgs>(args: SelectSubset<T, sedesCreateArgs<ExtArgs>>): Prisma__sedesClient<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Sedes.
     * @param {sedesCreateManyArgs} args - Arguments to create many Sedes.
     * @example
     * // Create many Sedes
     * const sedes = await prisma.sedes.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends sedesCreateManyArgs>(args?: SelectSubset<T, sedesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Sedes and returns the data saved in the database.
     * @param {sedesCreateManyAndReturnArgs} args - Arguments to create many Sedes.
     * @example
     * // Create many Sedes
     * const sedes = await prisma.sedes.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Sedes and only return the `id_sedes`
     * const sedesWithId_sedesOnly = await prisma.sedes.createManyAndReturn({
     *   select: { id_sedes: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends sedesCreateManyAndReturnArgs>(args?: SelectSubset<T, sedesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Sedes.
     * @param {sedesDeleteArgs} args - Arguments to delete one Sedes.
     * @example
     * // Delete one Sedes
     * const Sedes = await prisma.sedes.delete({
     *   where: {
     *     // ... filter to delete one Sedes
     *   }
     * })
     * 
     */
    delete<T extends sedesDeleteArgs>(args: SelectSubset<T, sedesDeleteArgs<ExtArgs>>): Prisma__sedesClient<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Sedes.
     * @param {sedesUpdateArgs} args - Arguments to update one Sedes.
     * @example
     * // Update one Sedes
     * const sedes = await prisma.sedes.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends sedesUpdateArgs>(args: SelectSubset<T, sedesUpdateArgs<ExtArgs>>): Prisma__sedesClient<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Sedes.
     * @param {sedesDeleteManyArgs} args - Arguments to filter Sedes to delete.
     * @example
     * // Delete a few Sedes
     * const { count } = await prisma.sedes.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends sedesDeleteManyArgs>(args?: SelectSubset<T, sedesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sedes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sedesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Sedes
     * const sedes = await prisma.sedes.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends sedesUpdateManyArgs>(args: SelectSubset<T, sedesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Sedes and returns the data updated in the database.
     * @param {sedesUpdateManyAndReturnArgs} args - Arguments to update many Sedes.
     * @example
     * // Update many Sedes
     * const sedes = await prisma.sedes.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Sedes and only return the `id_sedes`
     * const sedesWithId_sedesOnly = await prisma.sedes.updateManyAndReturn({
     *   select: { id_sedes: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends sedesUpdateManyAndReturnArgs>(args: SelectSubset<T, sedesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Sedes.
     * @param {sedesUpsertArgs} args - Arguments to update or create a Sedes.
     * @example
     * // Update or create a Sedes
     * const sedes = await prisma.sedes.upsert({
     *   create: {
     *     // ... data to create a Sedes
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Sedes we want to update
     *   }
     * })
     */
    upsert<T extends sedesUpsertArgs>(args: SelectSubset<T, sedesUpsertArgs<ExtArgs>>): Prisma__sedesClient<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Sedes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sedesCountArgs} args - Arguments to filter Sedes to count.
     * @example
     * // Count the number of Sedes
     * const count = await prisma.sedes.count({
     *   where: {
     *     // ... the filter for the Sedes we want to count
     *   }
     * })
    **/
    count<T extends sedesCountArgs>(
      args?: Subset<T, sedesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SedesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Sedes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SedesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SedesAggregateArgs>(args: Subset<T, SedesAggregateArgs>): Prisma.PrismaPromise<GetSedesAggregateType<T>>

    /**
     * Group by Sedes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {sedesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends sedesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: sedesGroupByArgs['orderBy'] }
        : { orderBy?: sedesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, sedesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSedesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the sedes model
   */
  readonly fields: sedesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for sedes.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__sedesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    almacenes<T extends sedes$almacenesArgs<ExtArgs> = {}>(args?: Subset<T, sedes$almacenesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$almacenesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    equipos<T extends sedes$equiposArgs<ExtArgs> = {}>(args?: Subset<T, sedes$equiposArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    empresas<T extends sedes$empresasArgs<ExtArgs> = {}>(args?: Subset<T, sedes$empresasArgs<ExtArgs>>): Prisma__empresasClient<$Result.GetResult<Prisma.$empresasPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the sedes model
   */
  interface sedesFieldRefs {
    readonly id_sedes: FieldRef<"sedes", 'BigInt'>
    readonly nombre: FieldRef<"sedes", 'String'>
    readonly departamento: FieldRef<"sedes", 'String'>
    readonly localidad: FieldRef<"sedes", 'String'>
    readonly activo: FieldRef<"sedes", 'Boolean'>
    readonly codigo_sede: FieldRef<"sedes", 'String'>
    readonly direccion: FieldRef<"sedes", 'String'>
    readonly empresa_id: FieldRef<"sedes", 'BigInt'>
    readonly fecha_creacion: FieldRef<"sedes", 'DateTime'>
    readonly telefono: FieldRef<"sedes", 'String'>
  }
    

  // Custom InputTypes
  /**
   * sedes findUnique
   */
  export type sedesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesInclude<ExtArgs> | null
    /**
     * Filter, which sedes to fetch.
     */
    where: sedesWhereUniqueInput
  }

  /**
   * sedes findUniqueOrThrow
   */
  export type sedesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesInclude<ExtArgs> | null
    /**
     * Filter, which sedes to fetch.
     */
    where: sedesWhereUniqueInput
  }

  /**
   * sedes findFirst
   */
  export type sedesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesInclude<ExtArgs> | null
    /**
     * Filter, which sedes to fetch.
     */
    where?: sedesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sedes to fetch.
     */
    orderBy?: sedesOrderByWithRelationInput | sedesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for sedes.
     */
    cursor?: sedesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sedes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sedes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of sedes.
     */
    distinct?: SedesScalarFieldEnum | SedesScalarFieldEnum[]
  }

  /**
   * sedes findFirstOrThrow
   */
  export type sedesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesInclude<ExtArgs> | null
    /**
     * Filter, which sedes to fetch.
     */
    where?: sedesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sedes to fetch.
     */
    orderBy?: sedesOrderByWithRelationInput | sedesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for sedes.
     */
    cursor?: sedesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sedes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sedes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of sedes.
     */
    distinct?: SedesScalarFieldEnum | SedesScalarFieldEnum[]
  }

  /**
   * sedes findMany
   */
  export type sedesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesInclude<ExtArgs> | null
    /**
     * Filter, which sedes to fetch.
     */
    where?: sedesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of sedes to fetch.
     */
    orderBy?: sedesOrderByWithRelationInput | sedesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing sedes.
     */
    cursor?: sedesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` sedes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` sedes.
     */
    skip?: number
    distinct?: SedesScalarFieldEnum | SedesScalarFieldEnum[]
  }

  /**
   * sedes create
   */
  export type sedesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesInclude<ExtArgs> | null
    /**
     * The data needed to create a sedes.
     */
    data: XOR<sedesCreateInput, sedesUncheckedCreateInput>
  }

  /**
   * sedes createMany
   */
  export type sedesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many sedes.
     */
    data: sedesCreateManyInput | sedesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * sedes createManyAndReturn
   */
  export type sedesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * The data used to create many sedes.
     */
    data: sedesCreateManyInput | sedesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * sedes update
   */
  export type sedesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesInclude<ExtArgs> | null
    /**
     * The data needed to update a sedes.
     */
    data: XOR<sedesUpdateInput, sedesUncheckedUpdateInput>
    /**
     * Choose, which sedes to update.
     */
    where: sedesWhereUniqueInput
  }

  /**
   * sedes updateMany
   */
  export type sedesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update sedes.
     */
    data: XOR<sedesUpdateManyMutationInput, sedesUncheckedUpdateManyInput>
    /**
     * Filter which sedes to update
     */
    where?: sedesWhereInput
    /**
     * Limit how many sedes to update.
     */
    limit?: number
  }

  /**
   * sedes updateManyAndReturn
   */
  export type sedesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * The data used to update sedes.
     */
    data: XOR<sedesUpdateManyMutationInput, sedesUncheckedUpdateManyInput>
    /**
     * Filter which sedes to update
     */
    where?: sedesWhereInput
    /**
     * Limit how many sedes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * sedes upsert
   */
  export type sedesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesInclude<ExtArgs> | null
    /**
     * The filter to search for the sedes to update in case it exists.
     */
    where: sedesWhereUniqueInput
    /**
     * In case the sedes found by the `where` argument doesn't exist, create a new sedes with this data.
     */
    create: XOR<sedesCreateInput, sedesUncheckedCreateInput>
    /**
     * In case the sedes was found with the provided `where` argument, update it with this data.
     */
    update: XOR<sedesUpdateInput, sedesUncheckedUpdateInput>
  }

  /**
   * sedes delete
   */
  export type sedesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesInclude<ExtArgs> | null
    /**
     * Filter which sedes to delete.
     */
    where: sedesWhereUniqueInput
  }

  /**
   * sedes deleteMany
   */
  export type sedesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which sedes to delete
     */
    where?: sedesWhereInput
    /**
     * Limit how many sedes to delete.
     */
    limit?: number
  }

  /**
   * sedes.almacenes
   */
  export type sedes$almacenesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesInclude<ExtArgs> | null
    where?: almacenesWhereInput
    orderBy?: almacenesOrderByWithRelationInput | almacenesOrderByWithRelationInput[]
    cursor?: almacenesWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AlmacenesScalarFieldEnum | AlmacenesScalarFieldEnum[]
  }

  /**
   * sedes.equipos
   */
  export type sedes$equiposArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    where?: equiposWhereInput
    orderBy?: equiposOrderByWithRelationInput | equiposOrderByWithRelationInput[]
    cursor?: equiposWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EquiposScalarFieldEnum | EquiposScalarFieldEnum[]
  }

  /**
   * sedes.empresas
   */
  export type sedes$empresasArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the empresas
     */
    select?: empresasSelect<ExtArgs> | null
    /**
     * Omit specific fields from the empresas
     */
    omit?: empresasOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: empresasInclude<ExtArgs> | null
    where?: empresasWhereInput
  }

  /**
   * sedes without action
   */
  export type sedesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the sedes
     */
    select?: sedesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the sedes
     */
    omit?: sedesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: sedesInclude<ExtArgs> | null
  }


  /**
   * Model almacenes
   */

  export type AggregateAlmacenes = {
    _count: AlmacenesCountAggregateOutputType | null
    _avg: AlmacenesAvgAggregateOutputType | null
    _sum: AlmacenesSumAggregateOutputType | null
    _min: AlmacenesMinAggregateOutputType | null
    _max: AlmacenesMaxAggregateOutputType | null
  }

  export type AlmacenesAvgAggregateOutputType = {
    id_almacen: number | null
    sede_id: number | null
    capacidad: Decimal | null
  }

  export type AlmacenesSumAggregateOutputType = {
    id_almacen: bigint | null
    sede_id: bigint | null
    capacidad: Decimal | null
  }

  export type AlmacenesMinAggregateOutputType = {
    id_almacen: bigint | null
    sede_id: bigint | null
    departamento: string | null
    codigo_almacen: string | null
    nombre: string | null
    descripcion: string | null
    capacidad: Decimal | null
    unidad_medida: string | null
    responsable: string | null
    activo: boolean | null
    fecha_creacion: Date | null
  }

  export type AlmacenesMaxAggregateOutputType = {
    id_almacen: bigint | null
    sede_id: bigint | null
    departamento: string | null
    codigo_almacen: string | null
    nombre: string | null
    descripcion: string | null
    capacidad: Decimal | null
    unidad_medida: string | null
    responsable: string | null
    activo: boolean | null
    fecha_creacion: Date | null
  }

  export type AlmacenesCountAggregateOutputType = {
    id_almacen: number
    sede_id: number
    departamento: number
    codigo_almacen: number
    nombre: number
    descripcion: number
    capacidad: number
    unidad_medida: number
    responsable: number
    activo: number
    fecha_creacion: number
    _all: number
  }


  export type AlmacenesAvgAggregateInputType = {
    id_almacen?: true
    sede_id?: true
    capacidad?: true
  }

  export type AlmacenesSumAggregateInputType = {
    id_almacen?: true
    sede_id?: true
    capacidad?: true
  }

  export type AlmacenesMinAggregateInputType = {
    id_almacen?: true
    sede_id?: true
    departamento?: true
    codigo_almacen?: true
    nombre?: true
    descripcion?: true
    capacidad?: true
    unidad_medida?: true
    responsable?: true
    activo?: true
    fecha_creacion?: true
  }

  export type AlmacenesMaxAggregateInputType = {
    id_almacen?: true
    sede_id?: true
    departamento?: true
    codigo_almacen?: true
    nombre?: true
    descripcion?: true
    capacidad?: true
    unidad_medida?: true
    responsable?: true
    activo?: true
    fecha_creacion?: true
  }

  export type AlmacenesCountAggregateInputType = {
    id_almacen?: true
    sede_id?: true
    departamento?: true
    codigo_almacen?: true
    nombre?: true
    descripcion?: true
    capacidad?: true
    unidad_medida?: true
    responsable?: true
    activo?: true
    fecha_creacion?: true
    _all?: true
  }

  export type AlmacenesAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which almacenes to aggregate.
     */
    where?: almacenesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of almacenes to fetch.
     */
    orderBy?: almacenesOrderByWithRelationInput | almacenesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: almacenesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` almacenes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` almacenes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned almacenes
    **/
    _count?: true | AlmacenesCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AlmacenesAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AlmacenesSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AlmacenesMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AlmacenesMaxAggregateInputType
  }

  export type GetAlmacenesAggregateType<T extends AlmacenesAggregateArgs> = {
        [P in keyof T & keyof AggregateAlmacenes]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAlmacenes[P]>
      : GetScalarType<T[P], AggregateAlmacenes[P]>
  }




  export type almacenesGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: almacenesWhereInput
    orderBy?: almacenesOrderByWithAggregationInput | almacenesOrderByWithAggregationInput[]
    by: AlmacenesScalarFieldEnum[] | AlmacenesScalarFieldEnum
    having?: almacenesScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AlmacenesCountAggregateInputType | true
    _avg?: AlmacenesAvgAggregateInputType
    _sum?: AlmacenesSumAggregateInputType
    _min?: AlmacenesMinAggregateInputType
    _max?: AlmacenesMaxAggregateInputType
  }

  export type AlmacenesGroupByOutputType = {
    id_almacen: bigint
    sede_id: bigint
    departamento: string
    codigo_almacen: string | null
    nombre: string
    descripcion: string | null
    capacidad: Decimal | null
    unidad_medida: string | null
    responsable: string | null
    activo: boolean
    fecha_creacion: Date
    _count: AlmacenesCountAggregateOutputType | null
    _avg: AlmacenesAvgAggregateOutputType | null
    _sum: AlmacenesSumAggregateOutputType | null
    _min: AlmacenesMinAggregateOutputType | null
    _max: AlmacenesMaxAggregateOutputType | null
  }

  type GetAlmacenesGroupByPayload<T extends almacenesGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AlmacenesGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AlmacenesGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AlmacenesGroupByOutputType[P]>
            : GetScalarType<T[P], AlmacenesGroupByOutputType[P]>
        }
      >
    >


  export type almacenesSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_almacen?: boolean
    sede_id?: boolean
    departamento?: boolean
    codigo_almacen?: boolean
    nombre?: boolean
    descripcion?: boolean
    capacidad?: boolean
    unidad_medida?: boolean
    responsable?: boolean
    activo?: boolean
    fecha_creacion?: boolean
    sedes?: boolean | sedesDefaultArgs<ExtArgs>
    equipos?: boolean | almacenes$equiposArgs<ExtArgs>
    _count?: boolean | AlmacenesCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["almacenes"]>

  export type almacenesSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_almacen?: boolean
    sede_id?: boolean
    departamento?: boolean
    codigo_almacen?: boolean
    nombre?: boolean
    descripcion?: boolean
    capacidad?: boolean
    unidad_medida?: boolean
    responsable?: boolean
    activo?: boolean
    fecha_creacion?: boolean
    sedes?: boolean | sedesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["almacenes"]>

  export type almacenesSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_almacen?: boolean
    sede_id?: boolean
    departamento?: boolean
    codigo_almacen?: boolean
    nombre?: boolean
    descripcion?: boolean
    capacidad?: boolean
    unidad_medida?: boolean
    responsable?: boolean
    activo?: boolean
    fecha_creacion?: boolean
    sedes?: boolean | sedesDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["almacenes"]>

  export type almacenesSelectScalar = {
    id_almacen?: boolean
    sede_id?: boolean
    departamento?: boolean
    codigo_almacen?: boolean
    nombre?: boolean
    descripcion?: boolean
    capacidad?: boolean
    unidad_medida?: boolean
    responsable?: boolean
    activo?: boolean
    fecha_creacion?: boolean
  }

  export type almacenesOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_almacen" | "sede_id" | "departamento" | "codigo_almacen" | "nombre" | "descripcion" | "capacidad" | "unidad_medida" | "responsable" | "activo" | "fecha_creacion", ExtArgs["result"]["almacenes"]>
  export type almacenesInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sedes?: boolean | sedesDefaultArgs<ExtArgs>
    equipos?: boolean | almacenes$equiposArgs<ExtArgs>
    _count?: boolean | AlmacenesCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type almacenesIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sedes?: boolean | sedesDefaultArgs<ExtArgs>
  }
  export type almacenesIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    sedes?: boolean | sedesDefaultArgs<ExtArgs>
  }

  export type $almacenesPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "almacenes"
    objects: {
      sedes: Prisma.$sedesPayload<ExtArgs>
      equipos: Prisma.$equiposPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id_almacen: bigint
      sede_id: bigint
      departamento: string
      codigo_almacen: string | null
      nombre: string
      descripcion: string | null
      capacidad: Prisma.Decimal | null
      unidad_medida: string | null
      responsable: string | null
      activo: boolean
      fecha_creacion: Date
    }, ExtArgs["result"]["almacenes"]>
    composites: {}
  }

  type almacenesGetPayload<S extends boolean | null | undefined | almacenesDefaultArgs> = $Result.GetResult<Prisma.$almacenesPayload, S>

  type almacenesCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<almacenesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: AlmacenesCountAggregateInputType | true
    }

  export interface almacenesDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['almacenes'], meta: { name: 'almacenes' } }
    /**
     * Find zero or one Almacenes that matches the filter.
     * @param {almacenesFindUniqueArgs} args - Arguments to find a Almacenes
     * @example
     * // Get one Almacenes
     * const almacenes = await prisma.almacenes.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends almacenesFindUniqueArgs>(args: SelectSubset<T, almacenesFindUniqueArgs<ExtArgs>>): Prisma__almacenesClient<$Result.GetResult<Prisma.$almacenesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Almacenes that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {almacenesFindUniqueOrThrowArgs} args - Arguments to find a Almacenes
     * @example
     * // Get one Almacenes
     * const almacenes = await prisma.almacenes.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends almacenesFindUniqueOrThrowArgs>(args: SelectSubset<T, almacenesFindUniqueOrThrowArgs<ExtArgs>>): Prisma__almacenesClient<$Result.GetResult<Prisma.$almacenesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Almacenes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {almacenesFindFirstArgs} args - Arguments to find a Almacenes
     * @example
     * // Get one Almacenes
     * const almacenes = await prisma.almacenes.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends almacenesFindFirstArgs>(args?: SelectSubset<T, almacenesFindFirstArgs<ExtArgs>>): Prisma__almacenesClient<$Result.GetResult<Prisma.$almacenesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Almacenes that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {almacenesFindFirstOrThrowArgs} args - Arguments to find a Almacenes
     * @example
     * // Get one Almacenes
     * const almacenes = await prisma.almacenes.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends almacenesFindFirstOrThrowArgs>(args?: SelectSubset<T, almacenesFindFirstOrThrowArgs<ExtArgs>>): Prisma__almacenesClient<$Result.GetResult<Prisma.$almacenesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Almacenes that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {almacenesFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Almacenes
     * const almacenes = await prisma.almacenes.findMany()
     * 
     * // Get first 10 Almacenes
     * const almacenes = await prisma.almacenes.findMany({ take: 10 })
     * 
     * // Only select the `id_almacen`
     * const almacenesWithId_almacenOnly = await prisma.almacenes.findMany({ select: { id_almacen: true } })
     * 
     */
    findMany<T extends almacenesFindManyArgs>(args?: SelectSubset<T, almacenesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$almacenesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Almacenes.
     * @param {almacenesCreateArgs} args - Arguments to create a Almacenes.
     * @example
     * // Create one Almacenes
     * const Almacenes = await prisma.almacenes.create({
     *   data: {
     *     // ... data to create a Almacenes
     *   }
     * })
     * 
     */
    create<T extends almacenesCreateArgs>(args: SelectSubset<T, almacenesCreateArgs<ExtArgs>>): Prisma__almacenesClient<$Result.GetResult<Prisma.$almacenesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Almacenes.
     * @param {almacenesCreateManyArgs} args - Arguments to create many Almacenes.
     * @example
     * // Create many Almacenes
     * const almacenes = await prisma.almacenes.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends almacenesCreateManyArgs>(args?: SelectSubset<T, almacenesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Almacenes and returns the data saved in the database.
     * @param {almacenesCreateManyAndReturnArgs} args - Arguments to create many Almacenes.
     * @example
     * // Create many Almacenes
     * const almacenes = await prisma.almacenes.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Almacenes and only return the `id_almacen`
     * const almacenesWithId_almacenOnly = await prisma.almacenes.createManyAndReturn({
     *   select: { id_almacen: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends almacenesCreateManyAndReturnArgs>(args?: SelectSubset<T, almacenesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$almacenesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Almacenes.
     * @param {almacenesDeleteArgs} args - Arguments to delete one Almacenes.
     * @example
     * // Delete one Almacenes
     * const Almacenes = await prisma.almacenes.delete({
     *   where: {
     *     // ... filter to delete one Almacenes
     *   }
     * })
     * 
     */
    delete<T extends almacenesDeleteArgs>(args: SelectSubset<T, almacenesDeleteArgs<ExtArgs>>): Prisma__almacenesClient<$Result.GetResult<Prisma.$almacenesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Almacenes.
     * @param {almacenesUpdateArgs} args - Arguments to update one Almacenes.
     * @example
     * // Update one Almacenes
     * const almacenes = await prisma.almacenes.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends almacenesUpdateArgs>(args: SelectSubset<T, almacenesUpdateArgs<ExtArgs>>): Prisma__almacenesClient<$Result.GetResult<Prisma.$almacenesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Almacenes.
     * @param {almacenesDeleteManyArgs} args - Arguments to filter Almacenes to delete.
     * @example
     * // Delete a few Almacenes
     * const { count } = await prisma.almacenes.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends almacenesDeleteManyArgs>(args?: SelectSubset<T, almacenesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Almacenes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {almacenesUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Almacenes
     * const almacenes = await prisma.almacenes.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends almacenesUpdateManyArgs>(args: SelectSubset<T, almacenesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Almacenes and returns the data updated in the database.
     * @param {almacenesUpdateManyAndReturnArgs} args - Arguments to update many Almacenes.
     * @example
     * // Update many Almacenes
     * const almacenes = await prisma.almacenes.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Almacenes and only return the `id_almacen`
     * const almacenesWithId_almacenOnly = await prisma.almacenes.updateManyAndReturn({
     *   select: { id_almacen: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends almacenesUpdateManyAndReturnArgs>(args: SelectSubset<T, almacenesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$almacenesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Almacenes.
     * @param {almacenesUpsertArgs} args - Arguments to update or create a Almacenes.
     * @example
     * // Update or create a Almacenes
     * const almacenes = await prisma.almacenes.upsert({
     *   create: {
     *     // ... data to create a Almacenes
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Almacenes we want to update
     *   }
     * })
     */
    upsert<T extends almacenesUpsertArgs>(args: SelectSubset<T, almacenesUpsertArgs<ExtArgs>>): Prisma__almacenesClient<$Result.GetResult<Prisma.$almacenesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Almacenes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {almacenesCountArgs} args - Arguments to filter Almacenes to count.
     * @example
     * // Count the number of Almacenes
     * const count = await prisma.almacenes.count({
     *   where: {
     *     // ... the filter for the Almacenes we want to count
     *   }
     * })
    **/
    count<T extends almacenesCountArgs>(
      args?: Subset<T, almacenesCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AlmacenesCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Almacenes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AlmacenesAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AlmacenesAggregateArgs>(args: Subset<T, AlmacenesAggregateArgs>): Prisma.PrismaPromise<GetAlmacenesAggregateType<T>>

    /**
     * Group by Almacenes.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {almacenesGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends almacenesGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: almacenesGroupByArgs['orderBy'] }
        : { orderBy?: almacenesGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, almacenesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAlmacenesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the almacenes model
   */
  readonly fields: almacenesFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for almacenes.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__almacenesClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    sedes<T extends sedesDefaultArgs<ExtArgs> = {}>(args?: Subset<T, sedesDefaultArgs<ExtArgs>>): Prisma__sedesClient<$Result.GetResult<Prisma.$sedesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
    equipos<T extends almacenes$equiposArgs<ExtArgs> = {}>(args?: Subset<T, almacenes$equiposArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the almacenes model
   */
  interface almacenesFieldRefs {
    readonly id_almacen: FieldRef<"almacenes", 'BigInt'>
    readonly sede_id: FieldRef<"almacenes", 'BigInt'>
    readonly departamento: FieldRef<"almacenes", 'String'>
    readonly codigo_almacen: FieldRef<"almacenes", 'String'>
    readonly nombre: FieldRef<"almacenes", 'String'>
    readonly descripcion: FieldRef<"almacenes", 'String'>
    readonly capacidad: FieldRef<"almacenes", 'Decimal'>
    readonly unidad_medida: FieldRef<"almacenes", 'String'>
    readonly responsable: FieldRef<"almacenes", 'String'>
    readonly activo: FieldRef<"almacenes", 'Boolean'>
    readonly fecha_creacion: FieldRef<"almacenes", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * almacenes findUnique
   */
  export type almacenesFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesInclude<ExtArgs> | null
    /**
     * Filter, which almacenes to fetch.
     */
    where: almacenesWhereUniqueInput
  }

  /**
   * almacenes findUniqueOrThrow
   */
  export type almacenesFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesInclude<ExtArgs> | null
    /**
     * Filter, which almacenes to fetch.
     */
    where: almacenesWhereUniqueInput
  }

  /**
   * almacenes findFirst
   */
  export type almacenesFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesInclude<ExtArgs> | null
    /**
     * Filter, which almacenes to fetch.
     */
    where?: almacenesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of almacenes to fetch.
     */
    orderBy?: almacenesOrderByWithRelationInput | almacenesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for almacenes.
     */
    cursor?: almacenesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` almacenes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` almacenes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of almacenes.
     */
    distinct?: AlmacenesScalarFieldEnum | AlmacenesScalarFieldEnum[]
  }

  /**
   * almacenes findFirstOrThrow
   */
  export type almacenesFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesInclude<ExtArgs> | null
    /**
     * Filter, which almacenes to fetch.
     */
    where?: almacenesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of almacenes to fetch.
     */
    orderBy?: almacenesOrderByWithRelationInput | almacenesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for almacenes.
     */
    cursor?: almacenesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` almacenes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` almacenes.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of almacenes.
     */
    distinct?: AlmacenesScalarFieldEnum | AlmacenesScalarFieldEnum[]
  }

  /**
   * almacenes findMany
   */
  export type almacenesFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesInclude<ExtArgs> | null
    /**
     * Filter, which almacenes to fetch.
     */
    where?: almacenesWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of almacenes to fetch.
     */
    orderBy?: almacenesOrderByWithRelationInput | almacenesOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing almacenes.
     */
    cursor?: almacenesWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` almacenes from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` almacenes.
     */
    skip?: number
    distinct?: AlmacenesScalarFieldEnum | AlmacenesScalarFieldEnum[]
  }

  /**
   * almacenes create
   */
  export type almacenesCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesInclude<ExtArgs> | null
    /**
     * The data needed to create a almacenes.
     */
    data: XOR<almacenesCreateInput, almacenesUncheckedCreateInput>
  }

  /**
   * almacenes createMany
   */
  export type almacenesCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many almacenes.
     */
    data: almacenesCreateManyInput | almacenesCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * almacenes createManyAndReturn
   */
  export type almacenesCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * The data used to create many almacenes.
     */
    data: almacenesCreateManyInput | almacenesCreateManyInput[]
    skipDuplicates?: boolean
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * almacenes update
   */
  export type almacenesUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesInclude<ExtArgs> | null
    /**
     * The data needed to update a almacenes.
     */
    data: XOR<almacenesUpdateInput, almacenesUncheckedUpdateInput>
    /**
     * Choose, which almacenes to update.
     */
    where: almacenesWhereUniqueInput
  }

  /**
   * almacenes updateMany
   */
  export type almacenesUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update almacenes.
     */
    data: XOR<almacenesUpdateManyMutationInput, almacenesUncheckedUpdateManyInput>
    /**
     * Filter which almacenes to update
     */
    where?: almacenesWhereInput
    /**
     * Limit how many almacenes to update.
     */
    limit?: number
  }

  /**
   * almacenes updateManyAndReturn
   */
  export type almacenesUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * The data used to update almacenes.
     */
    data: XOR<almacenesUpdateManyMutationInput, almacenesUncheckedUpdateManyInput>
    /**
     * Filter which almacenes to update
     */
    where?: almacenesWhereInput
    /**
     * Limit how many almacenes to update.
     */
    limit?: number
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesIncludeUpdateManyAndReturn<ExtArgs> | null
  }

  /**
   * almacenes upsert
   */
  export type almacenesUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesInclude<ExtArgs> | null
    /**
     * The filter to search for the almacenes to update in case it exists.
     */
    where: almacenesWhereUniqueInput
    /**
     * In case the almacenes found by the `where` argument doesn't exist, create a new almacenes with this data.
     */
    create: XOR<almacenesCreateInput, almacenesUncheckedCreateInput>
    /**
     * In case the almacenes was found with the provided `where` argument, update it with this data.
     */
    update: XOR<almacenesUpdateInput, almacenesUncheckedUpdateInput>
  }

  /**
   * almacenes delete
   */
  export type almacenesDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesInclude<ExtArgs> | null
    /**
     * Filter which almacenes to delete.
     */
    where: almacenesWhereUniqueInput
  }

  /**
   * almacenes deleteMany
   */
  export type almacenesDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which almacenes to delete
     */
    where?: almacenesWhereInput
    /**
     * Limit how many almacenes to delete.
     */
    limit?: number
  }

  /**
   * almacenes.equipos
   */
  export type almacenes$equiposArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    where?: equiposWhereInput
    orderBy?: equiposOrderByWithRelationInput | equiposOrderByWithRelationInput[]
    cursor?: equiposWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EquiposScalarFieldEnum | EquiposScalarFieldEnum[]
  }

  /**
   * almacenes without action
   */
  export type almacenesDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the almacenes
     */
    select?: almacenesSelect<ExtArgs> | null
    /**
     * Omit specific fields from the almacenes
     */
    omit?: almacenesOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: almacenesInclude<ExtArgs> | null
  }


  /**
   * Model tipos_de_equipos
   */

  export type AggregateTipos_de_equipos = {
    _count: Tipos_de_equiposCountAggregateOutputType | null
    _avg: Tipos_de_equiposAvgAggregateOutputType | null
    _sum: Tipos_de_equiposSumAggregateOutputType | null
    _min: Tipos_de_equiposMinAggregateOutputType | null
    _max: Tipos_de_equiposMaxAggregateOutputType | null
  }

  export type Tipos_de_equiposAvgAggregateOutputType = {
    id_tipos_equipos: number | null
  }

  export type Tipos_de_equiposSumAggregateOutputType = {
    id_tipos_equipos: bigint | null
  }

  export type Tipos_de_equiposMinAggregateOutputType = {
    id_tipos_equipos: bigint | null
    nombre: string | null
  }

  export type Tipos_de_equiposMaxAggregateOutputType = {
    id_tipos_equipos: bigint | null
    nombre: string | null
  }

  export type Tipos_de_equiposCountAggregateOutputType = {
    id_tipos_equipos: number
    nombre: number
    _all: number
  }


  export type Tipos_de_equiposAvgAggregateInputType = {
    id_tipos_equipos?: true
  }

  export type Tipos_de_equiposSumAggregateInputType = {
    id_tipos_equipos?: true
  }

  export type Tipos_de_equiposMinAggregateInputType = {
    id_tipos_equipos?: true
    nombre?: true
  }

  export type Tipos_de_equiposMaxAggregateInputType = {
    id_tipos_equipos?: true
    nombre?: true
  }

  export type Tipos_de_equiposCountAggregateInputType = {
    id_tipos_equipos?: true
    nombre?: true
    _all?: true
  }

  export type Tipos_de_equiposAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which tipos_de_equipos to aggregate.
     */
    where?: tipos_de_equiposWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tipos_de_equipos to fetch.
     */
    orderBy?: tipos_de_equiposOrderByWithRelationInput | tipos_de_equiposOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: tipos_de_equiposWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tipos_de_equipos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tipos_de_equipos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned tipos_de_equipos
    **/
    _count?: true | Tipos_de_equiposCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: Tipos_de_equiposAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: Tipos_de_equiposSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: Tipos_de_equiposMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: Tipos_de_equiposMaxAggregateInputType
  }

  export type GetTipos_de_equiposAggregateType<T extends Tipos_de_equiposAggregateArgs> = {
        [P in keyof T & keyof AggregateTipos_de_equipos]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTipos_de_equipos[P]>
      : GetScalarType<T[P], AggregateTipos_de_equipos[P]>
  }




  export type tipos_de_equiposGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: tipos_de_equiposWhereInput
    orderBy?: tipos_de_equiposOrderByWithAggregationInput | tipos_de_equiposOrderByWithAggregationInput[]
    by: Tipos_de_equiposScalarFieldEnum[] | Tipos_de_equiposScalarFieldEnum
    having?: tipos_de_equiposScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: Tipos_de_equiposCountAggregateInputType | true
    _avg?: Tipos_de_equiposAvgAggregateInputType
    _sum?: Tipos_de_equiposSumAggregateInputType
    _min?: Tipos_de_equiposMinAggregateInputType
    _max?: Tipos_de_equiposMaxAggregateInputType
  }

  export type Tipos_de_equiposGroupByOutputType = {
    id_tipos_equipos: bigint
    nombre: string
    _count: Tipos_de_equiposCountAggregateOutputType | null
    _avg: Tipos_de_equiposAvgAggregateOutputType | null
    _sum: Tipos_de_equiposSumAggregateOutputType | null
    _min: Tipos_de_equiposMinAggregateOutputType | null
    _max: Tipos_de_equiposMaxAggregateOutputType | null
  }

  type GetTipos_de_equiposGroupByPayload<T extends tipos_de_equiposGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<Tipos_de_equiposGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof Tipos_de_equiposGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], Tipos_de_equiposGroupByOutputType[P]>
            : GetScalarType<T[P], Tipos_de_equiposGroupByOutputType[P]>
        }
      >
    >


  export type tipos_de_equiposSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_tipos_equipos?: boolean
    nombre?: boolean
    equipos?: boolean | tipos_de_equipos$equiposArgs<ExtArgs>
    _count?: boolean | Tipos_de_equiposCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["tipos_de_equipos"]>

  export type tipos_de_equiposSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_tipos_equipos?: boolean
    nombre?: boolean
  }, ExtArgs["result"]["tipos_de_equipos"]>

  export type tipos_de_equiposSelectUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id_tipos_equipos?: boolean
    nombre?: boolean
  }, ExtArgs["result"]["tipos_de_equipos"]>

  export type tipos_de_equiposSelectScalar = {
    id_tipos_equipos?: boolean
    nombre?: boolean
  }

  export type tipos_de_equiposOmit<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetOmit<"id_tipos_equipos" | "nombre", ExtArgs["result"]["tipos_de_equipos"]>
  export type tipos_de_equiposInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    equipos?: boolean | tipos_de_equipos$equiposArgs<ExtArgs>
    _count?: boolean | Tipos_de_equiposCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type tipos_de_equiposIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}
  export type tipos_de_equiposIncludeUpdateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $tipos_de_equiposPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "tipos_de_equipos"
    objects: {
      equipos: Prisma.$equiposPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id_tipos_equipos: bigint
      nombre: string
    }, ExtArgs["result"]["tipos_de_equipos"]>
    composites: {}
  }

  type tipos_de_equiposGetPayload<S extends boolean | null | undefined | tipos_de_equiposDefaultArgs> = $Result.GetResult<Prisma.$tipos_de_equiposPayload, S>

  type tipos_de_equiposCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> =
    Omit<tipos_de_equiposFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
      select?: Tipos_de_equiposCountAggregateInputType | true
    }

  export interface tipos_de_equiposDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['tipos_de_equipos'], meta: { name: 'tipos_de_equipos' } }
    /**
     * Find zero or one Tipos_de_equipos that matches the filter.
     * @param {tipos_de_equiposFindUniqueArgs} args - Arguments to find a Tipos_de_equipos
     * @example
     * // Get one Tipos_de_equipos
     * const tipos_de_equipos = await prisma.tipos_de_equipos.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends tipos_de_equiposFindUniqueArgs>(args: SelectSubset<T, tipos_de_equiposFindUniqueArgs<ExtArgs>>): Prisma__tipos_de_equiposClient<$Result.GetResult<Prisma.$tipos_de_equiposPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find one Tipos_de_equipos that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {tipos_de_equiposFindUniqueOrThrowArgs} args - Arguments to find a Tipos_de_equipos
     * @example
     * // Get one Tipos_de_equipos
     * const tipos_de_equipos = await prisma.tipos_de_equipos.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends tipos_de_equiposFindUniqueOrThrowArgs>(args: SelectSubset<T, tipos_de_equiposFindUniqueOrThrowArgs<ExtArgs>>): Prisma__tipos_de_equiposClient<$Result.GetResult<Prisma.$tipos_de_equiposPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tipos_de_equipos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tipos_de_equiposFindFirstArgs} args - Arguments to find a Tipos_de_equipos
     * @example
     * // Get one Tipos_de_equipos
     * const tipos_de_equipos = await prisma.tipos_de_equipos.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends tipos_de_equiposFindFirstArgs>(args?: SelectSubset<T, tipos_de_equiposFindFirstArgs<ExtArgs>>): Prisma__tipos_de_equiposClient<$Result.GetResult<Prisma.$tipos_de_equiposPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

    /**
     * Find the first Tipos_de_equipos that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tipos_de_equiposFindFirstOrThrowArgs} args - Arguments to find a Tipos_de_equipos
     * @example
     * // Get one Tipos_de_equipos
     * const tipos_de_equipos = await prisma.tipos_de_equipos.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends tipos_de_equiposFindFirstOrThrowArgs>(args?: SelectSubset<T, tipos_de_equiposFindFirstOrThrowArgs<ExtArgs>>): Prisma__tipos_de_equiposClient<$Result.GetResult<Prisma.$tipos_de_equiposPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Find zero or more Tipos_de_equipos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tipos_de_equiposFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Tipos_de_equipos
     * const tipos_de_equipos = await prisma.tipos_de_equipos.findMany()
     * 
     * // Get first 10 Tipos_de_equipos
     * const tipos_de_equipos = await prisma.tipos_de_equipos.findMany({ take: 10 })
     * 
     * // Only select the `id_tipos_equipos`
     * const tipos_de_equiposWithId_tipos_equiposOnly = await prisma.tipos_de_equipos.findMany({ select: { id_tipos_equipos: true } })
     * 
     */
    findMany<T extends tipos_de_equiposFindManyArgs>(args?: SelectSubset<T, tipos_de_equiposFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tipos_de_equiposPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

    /**
     * Create a Tipos_de_equipos.
     * @param {tipos_de_equiposCreateArgs} args - Arguments to create a Tipos_de_equipos.
     * @example
     * // Create one Tipos_de_equipos
     * const Tipos_de_equipos = await prisma.tipos_de_equipos.create({
     *   data: {
     *     // ... data to create a Tipos_de_equipos
     *   }
     * })
     * 
     */
    create<T extends tipos_de_equiposCreateArgs>(args: SelectSubset<T, tipos_de_equiposCreateArgs<ExtArgs>>): Prisma__tipos_de_equiposClient<$Result.GetResult<Prisma.$tipos_de_equiposPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Create many Tipos_de_equipos.
     * @param {tipos_de_equiposCreateManyArgs} args - Arguments to create many Tipos_de_equipos.
     * @example
     * // Create many Tipos_de_equipos
     * const tipos_de_equipos = await prisma.tipos_de_equipos.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends tipos_de_equiposCreateManyArgs>(args?: SelectSubset<T, tipos_de_equiposCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Tipos_de_equipos and returns the data saved in the database.
     * @param {tipos_de_equiposCreateManyAndReturnArgs} args - Arguments to create many Tipos_de_equipos.
     * @example
     * // Create many Tipos_de_equipos
     * const tipos_de_equipos = await prisma.tipos_de_equipos.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Tipos_de_equipos and only return the `id_tipos_equipos`
     * const tipos_de_equiposWithId_tipos_equiposOnly = await prisma.tipos_de_equipos.createManyAndReturn({
     *   select: { id_tipos_equipos: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends tipos_de_equiposCreateManyAndReturnArgs>(args?: SelectSubset<T, tipos_de_equiposCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tipos_de_equiposPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

    /**
     * Delete a Tipos_de_equipos.
     * @param {tipos_de_equiposDeleteArgs} args - Arguments to delete one Tipos_de_equipos.
     * @example
     * // Delete one Tipos_de_equipos
     * const Tipos_de_equipos = await prisma.tipos_de_equipos.delete({
     *   where: {
     *     // ... filter to delete one Tipos_de_equipos
     *   }
     * })
     * 
     */
    delete<T extends tipos_de_equiposDeleteArgs>(args: SelectSubset<T, tipos_de_equiposDeleteArgs<ExtArgs>>): Prisma__tipos_de_equiposClient<$Result.GetResult<Prisma.$tipos_de_equiposPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Update one Tipos_de_equipos.
     * @param {tipos_de_equiposUpdateArgs} args - Arguments to update one Tipos_de_equipos.
     * @example
     * // Update one Tipos_de_equipos
     * const tipos_de_equipos = await prisma.tipos_de_equipos.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends tipos_de_equiposUpdateArgs>(args: SelectSubset<T, tipos_de_equiposUpdateArgs<ExtArgs>>): Prisma__tipos_de_equiposClient<$Result.GetResult<Prisma.$tipos_de_equiposPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

    /**
     * Delete zero or more Tipos_de_equipos.
     * @param {tipos_de_equiposDeleteManyArgs} args - Arguments to filter Tipos_de_equipos to delete.
     * @example
     * // Delete a few Tipos_de_equipos
     * const { count } = await prisma.tipos_de_equipos.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends tipos_de_equiposDeleteManyArgs>(args?: SelectSubset<T, tipos_de_equiposDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tipos_de_equipos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tipos_de_equiposUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Tipos_de_equipos
     * const tipos_de_equipos = await prisma.tipos_de_equipos.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends tipos_de_equiposUpdateManyArgs>(args: SelectSubset<T, tipos_de_equiposUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Tipos_de_equipos and returns the data updated in the database.
     * @param {tipos_de_equiposUpdateManyAndReturnArgs} args - Arguments to update many Tipos_de_equipos.
     * @example
     * // Update many Tipos_de_equipos
     * const tipos_de_equipos = await prisma.tipos_de_equipos.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Update zero or more Tipos_de_equipos and only return the `id_tipos_equipos`
     * const tipos_de_equiposWithId_tipos_equiposOnly = await prisma.tipos_de_equipos.updateManyAndReturn({
     *   select: { id_tipos_equipos: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    updateManyAndReturn<T extends tipos_de_equiposUpdateManyAndReturnArgs>(args: SelectSubset<T, tipos_de_equiposUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$tipos_de_equiposPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

    /**
     * Create or update one Tipos_de_equipos.
     * @param {tipos_de_equiposUpsertArgs} args - Arguments to update or create a Tipos_de_equipos.
     * @example
     * // Update or create a Tipos_de_equipos
     * const tipos_de_equipos = await prisma.tipos_de_equipos.upsert({
     *   create: {
     *     // ... data to create a Tipos_de_equipos
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Tipos_de_equipos we want to update
     *   }
     * })
     */
    upsert<T extends tipos_de_equiposUpsertArgs>(args: SelectSubset<T, tipos_de_equiposUpsertArgs<ExtArgs>>): Prisma__tipos_de_equiposClient<$Result.GetResult<Prisma.$tipos_de_equiposPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


    /**
     * Count the number of Tipos_de_equipos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tipos_de_equiposCountArgs} args - Arguments to filter Tipos_de_equipos to count.
     * @example
     * // Count the number of Tipos_de_equipos
     * const count = await prisma.tipos_de_equipos.count({
     *   where: {
     *     // ... the filter for the Tipos_de_equipos we want to count
     *   }
     * })
    **/
    count<T extends tipos_de_equiposCountArgs>(
      args?: Subset<T, tipos_de_equiposCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], Tipos_de_equiposCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Tipos_de_equipos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {Tipos_de_equiposAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends Tipos_de_equiposAggregateArgs>(args: Subset<T, Tipos_de_equiposAggregateArgs>): Prisma.PrismaPromise<GetTipos_de_equiposAggregateType<T>>

    /**
     * Group by Tipos_de_equipos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {tipos_de_equiposGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends tipos_de_equiposGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: tipos_de_equiposGroupByArgs['orderBy'] }
        : { orderBy?: tipos_de_equiposGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, tipos_de_equiposGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTipos_de_equiposGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the tipos_de_equipos model
   */
  readonly fields: tipos_de_equiposFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for tipos_de_equipos.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__tipos_de_equiposClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    equipos<T extends tipos_de_equipos$equiposArgs<ExtArgs> = {}>(args?: Subset<T, tipos_de_equipos$equiposArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$equiposPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the tipos_de_equipos model
   */
  interface tipos_de_equiposFieldRefs {
    readonly id_tipos_equipos: FieldRef<"tipos_de_equipos", 'BigInt'>
    readonly nombre: FieldRef<"tipos_de_equipos", 'String'>
  }
    

  // Custom InputTypes
  /**
   * tipos_de_equipos findUnique
   */
  export type tipos_de_equiposFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipos_de_equipos
     */
    select?: tipos_de_equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tipos_de_equipos
     */
    omit?: tipos_de_equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tipos_de_equiposInclude<ExtArgs> | null
    /**
     * Filter, which tipos_de_equipos to fetch.
     */
    where: tipos_de_equiposWhereUniqueInput
  }

  /**
   * tipos_de_equipos findUniqueOrThrow
   */
  export type tipos_de_equiposFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipos_de_equipos
     */
    select?: tipos_de_equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tipos_de_equipos
     */
    omit?: tipos_de_equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tipos_de_equiposInclude<ExtArgs> | null
    /**
     * Filter, which tipos_de_equipos to fetch.
     */
    where: tipos_de_equiposWhereUniqueInput
  }

  /**
   * tipos_de_equipos findFirst
   */
  export type tipos_de_equiposFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipos_de_equipos
     */
    select?: tipos_de_equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tipos_de_equipos
     */
    omit?: tipos_de_equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tipos_de_equiposInclude<ExtArgs> | null
    /**
     * Filter, which tipos_de_equipos to fetch.
     */
    where?: tipos_de_equiposWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tipos_de_equipos to fetch.
     */
    orderBy?: tipos_de_equiposOrderByWithRelationInput | tipos_de_equiposOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for tipos_de_equipos.
     */
    cursor?: tipos_de_equiposWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tipos_de_equipos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tipos_de_equipos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of tipos_de_equipos.
     */
    distinct?: Tipos_de_equiposScalarFieldEnum | Tipos_de_equiposScalarFieldEnum[]
  }

  /**
   * tipos_de_equipos findFirstOrThrow
   */
  export type tipos_de_equiposFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipos_de_equipos
     */
    select?: tipos_de_equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tipos_de_equipos
     */
    omit?: tipos_de_equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tipos_de_equiposInclude<ExtArgs> | null
    /**
     * Filter, which tipos_de_equipos to fetch.
     */
    where?: tipos_de_equiposWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tipos_de_equipos to fetch.
     */
    orderBy?: tipos_de_equiposOrderByWithRelationInput | tipos_de_equiposOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for tipos_de_equipos.
     */
    cursor?: tipos_de_equiposWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tipos_de_equipos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tipos_de_equipos.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of tipos_de_equipos.
     */
    distinct?: Tipos_de_equiposScalarFieldEnum | Tipos_de_equiposScalarFieldEnum[]
  }

  /**
   * tipos_de_equipos findMany
   */
  export type tipos_de_equiposFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipos_de_equipos
     */
    select?: tipos_de_equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tipos_de_equipos
     */
    omit?: tipos_de_equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tipos_de_equiposInclude<ExtArgs> | null
    /**
     * Filter, which tipos_de_equipos to fetch.
     */
    where?: tipos_de_equiposWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of tipos_de_equipos to fetch.
     */
    orderBy?: tipos_de_equiposOrderByWithRelationInput | tipos_de_equiposOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing tipos_de_equipos.
     */
    cursor?: tipos_de_equiposWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` tipos_de_equipos from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` tipos_de_equipos.
     */
    skip?: number
    distinct?: Tipos_de_equiposScalarFieldEnum | Tipos_de_equiposScalarFieldEnum[]
  }

  /**
   * tipos_de_equipos create
   */
  export type tipos_de_equiposCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipos_de_equipos
     */
    select?: tipos_de_equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tipos_de_equipos
     */
    omit?: tipos_de_equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tipos_de_equiposInclude<ExtArgs> | null
    /**
     * The data needed to create a tipos_de_equipos.
     */
    data: XOR<tipos_de_equiposCreateInput, tipos_de_equiposUncheckedCreateInput>
  }

  /**
   * tipos_de_equipos createMany
   */
  export type tipos_de_equiposCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many tipos_de_equipos.
     */
    data: tipos_de_equiposCreateManyInput | tipos_de_equiposCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * tipos_de_equipos createManyAndReturn
   */
  export type tipos_de_equiposCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipos_de_equipos
     */
    select?: tipos_de_equiposSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the tipos_de_equipos
     */
    omit?: tipos_de_equiposOmit<ExtArgs> | null
    /**
     * The data used to create many tipos_de_equipos.
     */
    data: tipos_de_equiposCreateManyInput | tipos_de_equiposCreateManyInput[]
    skipDuplicates?: boolean
  }

  /**
   * tipos_de_equipos update
   */
  export type tipos_de_equiposUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipos_de_equipos
     */
    select?: tipos_de_equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tipos_de_equipos
     */
    omit?: tipos_de_equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tipos_de_equiposInclude<ExtArgs> | null
    /**
     * The data needed to update a tipos_de_equipos.
     */
    data: XOR<tipos_de_equiposUpdateInput, tipos_de_equiposUncheckedUpdateInput>
    /**
     * Choose, which tipos_de_equipos to update.
     */
    where: tipos_de_equiposWhereUniqueInput
  }

  /**
   * tipos_de_equipos updateMany
   */
  export type tipos_de_equiposUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update tipos_de_equipos.
     */
    data: XOR<tipos_de_equiposUpdateManyMutationInput, tipos_de_equiposUncheckedUpdateManyInput>
    /**
     * Filter which tipos_de_equipos to update
     */
    where?: tipos_de_equiposWhereInput
    /**
     * Limit how many tipos_de_equipos to update.
     */
    limit?: number
  }

  /**
   * tipos_de_equipos updateManyAndReturn
   */
  export type tipos_de_equiposUpdateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipos_de_equipos
     */
    select?: tipos_de_equiposSelectUpdateManyAndReturn<ExtArgs> | null
    /**
     * Omit specific fields from the tipos_de_equipos
     */
    omit?: tipos_de_equiposOmit<ExtArgs> | null
    /**
     * The data used to update tipos_de_equipos.
     */
    data: XOR<tipos_de_equiposUpdateManyMutationInput, tipos_de_equiposUncheckedUpdateManyInput>
    /**
     * Filter which tipos_de_equipos to update
     */
    where?: tipos_de_equiposWhereInput
    /**
     * Limit how many tipos_de_equipos to update.
     */
    limit?: number
  }

  /**
   * tipos_de_equipos upsert
   */
  export type tipos_de_equiposUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipos_de_equipos
     */
    select?: tipos_de_equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tipos_de_equipos
     */
    omit?: tipos_de_equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tipos_de_equiposInclude<ExtArgs> | null
    /**
     * The filter to search for the tipos_de_equipos to update in case it exists.
     */
    where: tipos_de_equiposWhereUniqueInput
    /**
     * In case the tipos_de_equipos found by the `where` argument doesn't exist, create a new tipos_de_equipos with this data.
     */
    create: XOR<tipos_de_equiposCreateInput, tipos_de_equiposUncheckedCreateInput>
    /**
     * In case the tipos_de_equipos was found with the provided `where` argument, update it with this data.
     */
    update: XOR<tipos_de_equiposUpdateInput, tipos_de_equiposUncheckedUpdateInput>
  }

  /**
   * tipos_de_equipos delete
   */
  export type tipos_de_equiposDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipos_de_equipos
     */
    select?: tipos_de_equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tipos_de_equipos
     */
    omit?: tipos_de_equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tipos_de_equiposInclude<ExtArgs> | null
    /**
     * Filter which tipos_de_equipos to delete.
     */
    where: tipos_de_equiposWhereUniqueInput
  }

  /**
   * tipos_de_equipos deleteMany
   */
  export type tipos_de_equiposDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which tipos_de_equipos to delete
     */
    where?: tipos_de_equiposWhereInput
    /**
     * Limit how many tipos_de_equipos to delete.
     */
    limit?: number
  }

  /**
   * tipos_de_equipos.equipos
   */
  export type tipos_de_equipos$equiposArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the equipos
     */
    select?: equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the equipos
     */
    omit?: equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: equiposInclude<ExtArgs> | null
    where?: equiposWhereInput
    orderBy?: equiposOrderByWithRelationInput | equiposOrderByWithRelationInput[]
    cursor?: equiposWhereUniqueInput
    take?: number
    skip?: number
    distinct?: EquiposScalarFieldEnum | EquiposScalarFieldEnum[]
  }

  /**
   * tipos_de_equipos without action
   */
  export type tipos_de_equiposDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the tipos_de_equipos
     */
    select?: tipos_de_equiposSelect<ExtArgs> | null
    /**
     * Omit specific fields from the tipos_de_equipos
     */
    omit?: tipos_de_equiposOmit<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: tipos_de_equiposInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const EmpresasScalarFieldEnum: {
    id_empresa: 'id_empresa',
    codigo_empresa: 'codigo_empresa',
    nombre: 'nombre',
    razon_social: 'razon_social',
    nit: 'nit',
    telefono: 'telefono',
    email: 'email',
    direccion: 'direccion',
    activo: 'activo',
    fecha_creacion: 'fecha_creacion'
  };

  export type EmpresasScalarFieldEnum = (typeof EmpresasScalarFieldEnum)[keyof typeof EmpresasScalarFieldEnum]


  export const EmpleadosScalarFieldEnum: {
    id_empleados: 'id_empleados',
    nombre_completo: 'nombre_completo',
    cedula: 'cedula'
  };

  export type EmpleadosScalarFieldEnum = (typeof EmpleadosScalarFieldEnum)[keyof typeof EmpleadosScalarFieldEnum]


  export const EquiposScalarFieldEnum: {
    id_equipos: 'id_equipos',
    tipo_id: 'tipo_id',
    marca_id: 'marca_id',
    sede_id: 'sede_id',
    empleado_id: 'empleado_id',
    modelo: 'modelo',
    serial: 'serial',
    numero_activo: 'numero_activo',
    hostname: 'hostname',
    ip_address: 'ip_address',
    tipo_ip: 'tipo_ip',
    estado: 'estado',
    usuario_pc: 'usuario_pc',
    procesador: 'procesador',
    ram: 'ram',
    disco: 'disco',
    sistema_operativo: 'sistema_operativo',
    observaciones: 'observaciones',
    fecha_compra: 'fecha_compra',
    fecha_registro: 'fecha_registro',
    fecha_ultima_actualizacion: 'fecha_ultima_actualizacion',
    almacen_id: 'almacen_id'
  };

  export type EquiposScalarFieldEnum = (typeof EquiposScalarFieldEnum)[keyof typeof EquiposScalarFieldEnum]


  export const MarcasScalarFieldEnum: {
    id_marca: 'id_marca',
    nombre: 'nombre'
  };

  export type MarcasScalarFieldEnum = (typeof MarcasScalarFieldEnum)[keyof typeof MarcasScalarFieldEnum]


  export const SedesScalarFieldEnum: {
    id_sedes: 'id_sedes',
    nombre: 'nombre',
    departamento: 'departamento',
    localidad: 'localidad',
    activo: 'activo',
    codigo_sede: 'codigo_sede',
    direccion: 'direccion',
    empresa_id: 'empresa_id',
    fecha_creacion: 'fecha_creacion',
    telefono: 'telefono'
  };

  export type SedesScalarFieldEnum = (typeof SedesScalarFieldEnum)[keyof typeof SedesScalarFieldEnum]


  export const AlmacenesScalarFieldEnum: {
    id_almacen: 'id_almacen',
    sede_id: 'sede_id',
    departamento: 'departamento',
    codigo_almacen: 'codigo_almacen',
    nombre: 'nombre',
    descripcion: 'descripcion',
    capacidad: 'capacidad',
    unidad_medida: 'unidad_medida',
    responsable: 'responsable',
    activo: 'activo',
    fecha_creacion: 'fecha_creacion'
  };

  export type AlmacenesScalarFieldEnum = (typeof AlmacenesScalarFieldEnum)[keyof typeof AlmacenesScalarFieldEnum]


  export const Tipos_de_equiposScalarFieldEnum: {
    id_tipos_equipos: 'id_tipos_equipos',
    nombre: 'nombre'
  };

  export type Tipos_de_equiposScalarFieldEnum = (typeof Tipos_de_equiposScalarFieldEnum)[keyof typeof Tipos_de_equiposScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const QueryMode: {
    default: 'default',
    insensitive: 'insensitive'
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references
   */


  /**
   * Reference to a field of type 'BigInt'
   */
  export type BigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt'>
    


  /**
   * Reference to a field of type 'BigInt[]'
   */
  export type ListBigIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'BigInt[]'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


  /**
   * Reference to a field of type 'Decimal'
   */
  export type DecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal'>
    


  /**
   * Reference to a field of type 'Decimal[]'
   */
  export type ListDecimalFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Decimal[]'>
    


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    
  /**
   * Deep Input Types
   */


  export type empresasWhereInput = {
    AND?: empresasWhereInput | empresasWhereInput[]
    OR?: empresasWhereInput[]
    NOT?: empresasWhereInput | empresasWhereInput[]
    id_empresa?: BigIntFilter<"empresas"> | bigint | number
    codigo_empresa?: StringFilter<"empresas"> | string
    nombre?: StringFilter<"empresas"> | string
    razon_social?: StringNullableFilter<"empresas"> | string | null
    nit?: StringNullableFilter<"empresas"> | string | null
    telefono?: StringNullableFilter<"empresas"> | string | null
    email?: StringNullableFilter<"empresas"> | string | null
    direccion?: StringNullableFilter<"empresas"> | string | null
    activo?: BoolFilter<"empresas"> | boolean
    fecha_creacion?: DateTimeFilter<"empresas"> | Date | string
    sedes?: SedesListRelationFilter
  }

  export type empresasOrderByWithRelationInput = {
    id_empresa?: SortOrder
    codigo_empresa?: SortOrder
    nombre?: SortOrder
    razon_social?: SortOrderInput | SortOrder
    nit?: SortOrderInput | SortOrder
    telefono?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    direccion?: SortOrderInput | SortOrder
    activo?: SortOrder
    fecha_creacion?: SortOrder
    sedes?: sedesOrderByRelationAggregateInput
  }

  export type empresasWhereUniqueInput = Prisma.AtLeast<{
    id_empresa?: bigint | number
    codigo_empresa?: string
    nit?: string
    AND?: empresasWhereInput | empresasWhereInput[]
    OR?: empresasWhereInput[]
    NOT?: empresasWhereInput | empresasWhereInput[]
    nombre?: StringFilter<"empresas"> | string
    razon_social?: StringNullableFilter<"empresas"> | string | null
    telefono?: StringNullableFilter<"empresas"> | string | null
    email?: StringNullableFilter<"empresas"> | string | null
    direccion?: StringNullableFilter<"empresas"> | string | null
    activo?: BoolFilter<"empresas"> | boolean
    fecha_creacion?: DateTimeFilter<"empresas"> | Date | string
    sedes?: SedesListRelationFilter
  }, "id_empresa" | "codigo_empresa" | "nit">

  export type empresasOrderByWithAggregationInput = {
    id_empresa?: SortOrder
    codigo_empresa?: SortOrder
    nombre?: SortOrder
    razon_social?: SortOrderInput | SortOrder
    nit?: SortOrderInput | SortOrder
    telefono?: SortOrderInput | SortOrder
    email?: SortOrderInput | SortOrder
    direccion?: SortOrderInput | SortOrder
    activo?: SortOrder
    fecha_creacion?: SortOrder
    _count?: empresasCountOrderByAggregateInput
    _avg?: empresasAvgOrderByAggregateInput
    _max?: empresasMaxOrderByAggregateInput
    _min?: empresasMinOrderByAggregateInput
    _sum?: empresasSumOrderByAggregateInput
  }

  export type empresasScalarWhereWithAggregatesInput = {
    AND?: empresasScalarWhereWithAggregatesInput | empresasScalarWhereWithAggregatesInput[]
    OR?: empresasScalarWhereWithAggregatesInput[]
    NOT?: empresasScalarWhereWithAggregatesInput | empresasScalarWhereWithAggregatesInput[]
    id_empresa?: BigIntWithAggregatesFilter<"empresas"> | bigint | number
    codigo_empresa?: StringWithAggregatesFilter<"empresas"> | string
    nombre?: StringWithAggregatesFilter<"empresas"> | string
    razon_social?: StringNullableWithAggregatesFilter<"empresas"> | string | null
    nit?: StringNullableWithAggregatesFilter<"empresas"> | string | null
    telefono?: StringNullableWithAggregatesFilter<"empresas"> | string | null
    email?: StringNullableWithAggregatesFilter<"empresas"> | string | null
    direccion?: StringNullableWithAggregatesFilter<"empresas"> | string | null
    activo?: BoolWithAggregatesFilter<"empresas"> | boolean
    fecha_creacion?: DateTimeWithAggregatesFilter<"empresas"> | Date | string
  }

  export type empleadosWhereInput = {
    AND?: empleadosWhereInput | empleadosWhereInput[]
    OR?: empleadosWhereInput[]
    NOT?: empleadosWhereInput | empleadosWhereInput[]
    id_empleados?: BigIntFilter<"empleados"> | bigint | number
    nombre_completo?: StringFilter<"empleados"> | string
    cedula?: StringFilter<"empleados"> | string
    equipos?: EquiposListRelationFilter
  }

  export type empleadosOrderByWithRelationInput = {
    id_empleados?: SortOrder
    nombre_completo?: SortOrder
    cedula?: SortOrder
    equipos?: equiposOrderByRelationAggregateInput
  }

  export type empleadosWhereUniqueInput = Prisma.AtLeast<{
    id_empleados?: bigint | number
    cedula?: string
    AND?: empleadosWhereInput | empleadosWhereInput[]
    OR?: empleadosWhereInput[]
    NOT?: empleadosWhereInput | empleadosWhereInput[]
    nombre_completo?: StringFilter<"empleados"> | string
    equipos?: EquiposListRelationFilter
  }, "id_empleados" | "cedula">

  export type empleadosOrderByWithAggregationInput = {
    id_empleados?: SortOrder
    nombre_completo?: SortOrder
    cedula?: SortOrder
    _count?: empleadosCountOrderByAggregateInput
    _avg?: empleadosAvgOrderByAggregateInput
    _max?: empleadosMaxOrderByAggregateInput
    _min?: empleadosMinOrderByAggregateInput
    _sum?: empleadosSumOrderByAggregateInput
  }

  export type empleadosScalarWhereWithAggregatesInput = {
    AND?: empleadosScalarWhereWithAggregatesInput | empleadosScalarWhereWithAggregatesInput[]
    OR?: empleadosScalarWhereWithAggregatesInput[]
    NOT?: empleadosScalarWhereWithAggregatesInput | empleadosScalarWhereWithAggregatesInput[]
    id_empleados?: BigIntWithAggregatesFilter<"empleados"> | bigint | number
    nombre_completo?: StringWithAggregatesFilter<"empleados"> | string
    cedula?: StringWithAggregatesFilter<"empleados"> | string
  }

  export type equiposWhereInput = {
    AND?: equiposWhereInput | equiposWhereInput[]
    OR?: equiposWhereInput[]
    NOT?: equiposWhereInput | equiposWhereInput[]
    id_equipos?: UuidFilter<"equipos"> | string
    tipo_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    marca_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    sede_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    empleado_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    modelo?: StringNullableFilter<"equipos"> | string | null
    serial?: StringFilter<"equipos"> | string
    numero_activo?: StringNullableFilter<"equipos"> | string | null
    hostname?: StringNullableFilter<"equipos"> | string | null
    ip_address?: StringNullableFilter<"equipos"> | string | null
    tipo_ip?: StringNullableFilter<"equipos"> | string | null
    estado?: StringNullableFilter<"equipos"> | string | null
    usuario_pc?: StringNullableFilter<"equipos"> | string | null
    procesador?: StringNullableFilter<"equipos"> | string | null
    ram?: StringNullableFilter<"equipos"> | string | null
    disco?: StringNullableFilter<"equipos"> | string | null
    sistema_operativo?: StringNullableFilter<"equipos"> | string | null
    observaciones?: StringNullableFilter<"equipos"> | string | null
    fecha_compra?: DateTimeNullableFilter<"equipos"> | Date | string | null
    fecha_registro?: DateTimeNullableFilter<"equipos"> | Date | string | null
    fecha_ultima_actualizacion?: DateTimeNullableFilter<"equipos"> | Date | string | null
    almacen_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    almacenes?: XOR<AlmacenesNullableScalarRelationFilter, almacenesWhereInput> | null
    empleados?: XOR<EmpleadosNullableScalarRelationFilter, empleadosWhereInput> | null
    marcas?: XOR<MarcasNullableScalarRelationFilter, marcasWhereInput> | null
    sedes?: XOR<SedesNullableScalarRelationFilter, sedesWhereInput> | null
    tipos_de_equipos?: XOR<Tipos_de_equiposNullableScalarRelationFilter, tipos_de_equiposWhereInput> | null
  }

  export type equiposOrderByWithRelationInput = {
    id_equipos?: SortOrder
    tipo_id?: SortOrderInput | SortOrder
    marca_id?: SortOrderInput | SortOrder
    sede_id?: SortOrderInput | SortOrder
    empleado_id?: SortOrderInput | SortOrder
    modelo?: SortOrderInput | SortOrder
    serial?: SortOrder
    numero_activo?: SortOrderInput | SortOrder
    hostname?: SortOrderInput | SortOrder
    ip_address?: SortOrderInput | SortOrder
    tipo_ip?: SortOrderInput | SortOrder
    estado?: SortOrderInput | SortOrder
    usuario_pc?: SortOrderInput | SortOrder
    procesador?: SortOrderInput | SortOrder
    ram?: SortOrderInput | SortOrder
    disco?: SortOrderInput | SortOrder
    sistema_operativo?: SortOrderInput | SortOrder
    observaciones?: SortOrderInput | SortOrder
    fecha_compra?: SortOrderInput | SortOrder
    fecha_registro?: SortOrderInput | SortOrder
    fecha_ultima_actualizacion?: SortOrderInput | SortOrder
    almacen_id?: SortOrderInput | SortOrder
    almacenes?: almacenesOrderByWithRelationInput
    empleados?: empleadosOrderByWithRelationInput
    marcas?: marcasOrderByWithRelationInput
    sedes?: sedesOrderByWithRelationInput
    tipos_de_equipos?: tipos_de_equiposOrderByWithRelationInput
  }

  export type equiposWhereUniqueInput = Prisma.AtLeast<{
    id_equipos?: string
    serial?: string
    numero_activo?: string
    hostname?: string
    AND?: equiposWhereInput | equiposWhereInput[]
    OR?: equiposWhereInput[]
    NOT?: equiposWhereInput | equiposWhereInput[]
    tipo_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    marca_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    sede_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    empleado_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    modelo?: StringNullableFilter<"equipos"> | string | null
    ip_address?: StringNullableFilter<"equipos"> | string | null
    tipo_ip?: StringNullableFilter<"equipos"> | string | null
    estado?: StringNullableFilter<"equipos"> | string | null
    usuario_pc?: StringNullableFilter<"equipos"> | string | null
    procesador?: StringNullableFilter<"equipos"> | string | null
    ram?: StringNullableFilter<"equipos"> | string | null
    disco?: StringNullableFilter<"equipos"> | string | null
    sistema_operativo?: StringNullableFilter<"equipos"> | string | null
    observaciones?: StringNullableFilter<"equipos"> | string | null
    fecha_compra?: DateTimeNullableFilter<"equipos"> | Date | string | null
    fecha_registro?: DateTimeNullableFilter<"equipos"> | Date | string | null
    fecha_ultima_actualizacion?: DateTimeNullableFilter<"equipos"> | Date | string | null
    almacen_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    almacenes?: XOR<AlmacenesNullableScalarRelationFilter, almacenesWhereInput> | null
    empleados?: XOR<EmpleadosNullableScalarRelationFilter, empleadosWhereInput> | null
    marcas?: XOR<MarcasNullableScalarRelationFilter, marcasWhereInput> | null
    sedes?: XOR<SedesNullableScalarRelationFilter, sedesWhereInput> | null
    tipos_de_equipos?: XOR<Tipos_de_equiposNullableScalarRelationFilter, tipos_de_equiposWhereInput> | null
  }, "id_equipos" | "serial" | "numero_activo" | "hostname">

  export type equiposOrderByWithAggregationInput = {
    id_equipos?: SortOrder
    tipo_id?: SortOrderInput | SortOrder
    marca_id?: SortOrderInput | SortOrder
    sede_id?: SortOrderInput | SortOrder
    empleado_id?: SortOrderInput | SortOrder
    modelo?: SortOrderInput | SortOrder
    serial?: SortOrder
    numero_activo?: SortOrderInput | SortOrder
    hostname?: SortOrderInput | SortOrder
    ip_address?: SortOrderInput | SortOrder
    tipo_ip?: SortOrderInput | SortOrder
    estado?: SortOrderInput | SortOrder
    usuario_pc?: SortOrderInput | SortOrder
    procesador?: SortOrderInput | SortOrder
    ram?: SortOrderInput | SortOrder
    disco?: SortOrderInput | SortOrder
    sistema_operativo?: SortOrderInput | SortOrder
    observaciones?: SortOrderInput | SortOrder
    fecha_compra?: SortOrderInput | SortOrder
    fecha_registro?: SortOrderInput | SortOrder
    fecha_ultima_actualizacion?: SortOrderInput | SortOrder
    almacen_id?: SortOrderInput | SortOrder
    _count?: equiposCountOrderByAggregateInput
    _avg?: equiposAvgOrderByAggregateInput
    _max?: equiposMaxOrderByAggregateInput
    _min?: equiposMinOrderByAggregateInput
    _sum?: equiposSumOrderByAggregateInput
  }

  export type equiposScalarWhereWithAggregatesInput = {
    AND?: equiposScalarWhereWithAggregatesInput | equiposScalarWhereWithAggregatesInput[]
    OR?: equiposScalarWhereWithAggregatesInput[]
    NOT?: equiposScalarWhereWithAggregatesInput | equiposScalarWhereWithAggregatesInput[]
    id_equipos?: UuidWithAggregatesFilter<"equipos"> | string
    tipo_id?: BigIntNullableWithAggregatesFilter<"equipos"> | bigint | number | null
    marca_id?: BigIntNullableWithAggregatesFilter<"equipos"> | bigint | number | null
    sede_id?: BigIntNullableWithAggregatesFilter<"equipos"> | bigint | number | null
    empleado_id?: BigIntNullableWithAggregatesFilter<"equipos"> | bigint | number | null
    modelo?: StringNullableWithAggregatesFilter<"equipos"> | string | null
    serial?: StringWithAggregatesFilter<"equipos"> | string
    numero_activo?: StringNullableWithAggregatesFilter<"equipos"> | string | null
    hostname?: StringNullableWithAggregatesFilter<"equipos"> | string | null
    ip_address?: StringNullableWithAggregatesFilter<"equipos"> | string | null
    tipo_ip?: StringNullableWithAggregatesFilter<"equipos"> | string | null
    estado?: StringNullableWithAggregatesFilter<"equipos"> | string | null
    usuario_pc?: StringNullableWithAggregatesFilter<"equipos"> | string | null
    procesador?: StringNullableWithAggregatesFilter<"equipos"> | string | null
    ram?: StringNullableWithAggregatesFilter<"equipos"> | string | null
    disco?: StringNullableWithAggregatesFilter<"equipos"> | string | null
    sistema_operativo?: StringNullableWithAggregatesFilter<"equipos"> | string | null
    observaciones?: StringNullableWithAggregatesFilter<"equipos"> | string | null
    fecha_compra?: DateTimeNullableWithAggregatesFilter<"equipos"> | Date | string | null
    fecha_registro?: DateTimeNullableWithAggregatesFilter<"equipos"> | Date | string | null
    fecha_ultima_actualizacion?: DateTimeNullableWithAggregatesFilter<"equipos"> | Date | string | null
    almacen_id?: BigIntNullableWithAggregatesFilter<"equipos"> | bigint | number | null
  }

  export type marcasWhereInput = {
    AND?: marcasWhereInput | marcasWhereInput[]
    OR?: marcasWhereInput[]
    NOT?: marcasWhereInput | marcasWhereInput[]
    id_marca?: BigIntFilter<"marcas"> | bigint | number
    nombre?: StringFilter<"marcas"> | string
    equipos?: EquiposListRelationFilter
  }

  export type marcasOrderByWithRelationInput = {
    id_marca?: SortOrder
    nombre?: SortOrder
    equipos?: equiposOrderByRelationAggregateInput
  }

  export type marcasWhereUniqueInput = Prisma.AtLeast<{
    id_marca?: bigint | number
    nombre?: string
    AND?: marcasWhereInput | marcasWhereInput[]
    OR?: marcasWhereInput[]
    NOT?: marcasWhereInput | marcasWhereInput[]
    equipos?: EquiposListRelationFilter
  }, "id_marca" | "nombre">

  export type marcasOrderByWithAggregationInput = {
    id_marca?: SortOrder
    nombre?: SortOrder
    _count?: marcasCountOrderByAggregateInput
    _avg?: marcasAvgOrderByAggregateInput
    _max?: marcasMaxOrderByAggregateInput
    _min?: marcasMinOrderByAggregateInput
    _sum?: marcasSumOrderByAggregateInput
  }

  export type marcasScalarWhereWithAggregatesInput = {
    AND?: marcasScalarWhereWithAggregatesInput | marcasScalarWhereWithAggregatesInput[]
    OR?: marcasScalarWhereWithAggregatesInput[]
    NOT?: marcasScalarWhereWithAggregatesInput | marcasScalarWhereWithAggregatesInput[]
    id_marca?: BigIntWithAggregatesFilter<"marcas"> | bigint | number
    nombre?: StringWithAggregatesFilter<"marcas"> | string
  }

  export type sedesWhereInput = {
    AND?: sedesWhereInput | sedesWhereInput[]
    OR?: sedesWhereInput[]
    NOT?: sedesWhereInput | sedesWhereInput[]
    id_sedes?: BigIntFilter<"sedes"> | bigint | number
    nombre?: StringFilter<"sedes"> | string
    departamento?: StringFilter<"sedes"> | string
    localidad?: StringNullableFilter<"sedes"> | string | null
    activo?: BoolFilter<"sedes"> | boolean
    codigo_sede?: StringNullableFilter<"sedes"> | string | null
    direccion?: StringNullableFilter<"sedes"> | string | null
    empresa_id?: BigIntNullableFilter<"sedes"> | bigint | number | null
    fecha_creacion?: DateTimeFilter<"sedes"> | Date | string
    telefono?: StringNullableFilter<"sedes"> | string | null
    almacenes?: AlmacenesListRelationFilter
    equipos?: EquiposListRelationFilter
    empresas?: XOR<EmpresasNullableScalarRelationFilter, empresasWhereInput> | null
  }

  export type sedesOrderByWithRelationInput = {
    id_sedes?: SortOrder
    nombre?: SortOrder
    departamento?: SortOrder
    localidad?: SortOrderInput | SortOrder
    activo?: SortOrder
    codigo_sede?: SortOrderInput | SortOrder
    direccion?: SortOrderInput | SortOrder
    empresa_id?: SortOrderInput | SortOrder
    fecha_creacion?: SortOrder
    telefono?: SortOrderInput | SortOrder
    almacenes?: almacenesOrderByRelationAggregateInput
    equipos?: equiposOrderByRelationAggregateInput
    empresas?: empresasOrderByWithRelationInput
  }

  export type sedesWhereUniqueInput = Prisma.AtLeast<{
    id_sedes?: bigint | number
    AND?: sedesWhereInput | sedesWhereInput[]
    OR?: sedesWhereInput[]
    NOT?: sedesWhereInput | sedesWhereInput[]
    nombre?: StringFilter<"sedes"> | string
    departamento?: StringFilter<"sedes"> | string
    localidad?: StringNullableFilter<"sedes"> | string | null
    activo?: BoolFilter<"sedes"> | boolean
    codigo_sede?: StringNullableFilter<"sedes"> | string | null
    direccion?: StringNullableFilter<"sedes"> | string | null
    empresa_id?: BigIntNullableFilter<"sedes"> | bigint | number | null
    fecha_creacion?: DateTimeFilter<"sedes"> | Date | string
    telefono?: StringNullableFilter<"sedes"> | string | null
    almacenes?: AlmacenesListRelationFilter
    equipos?: EquiposListRelationFilter
    empresas?: XOR<EmpresasNullableScalarRelationFilter, empresasWhereInput> | null
  }, "id_sedes">

  export type sedesOrderByWithAggregationInput = {
    id_sedes?: SortOrder
    nombre?: SortOrder
    departamento?: SortOrder
    localidad?: SortOrderInput | SortOrder
    activo?: SortOrder
    codigo_sede?: SortOrderInput | SortOrder
    direccion?: SortOrderInput | SortOrder
    empresa_id?: SortOrderInput | SortOrder
    fecha_creacion?: SortOrder
    telefono?: SortOrderInput | SortOrder
    _count?: sedesCountOrderByAggregateInput
    _avg?: sedesAvgOrderByAggregateInput
    _max?: sedesMaxOrderByAggregateInput
    _min?: sedesMinOrderByAggregateInput
    _sum?: sedesSumOrderByAggregateInput
  }

  export type sedesScalarWhereWithAggregatesInput = {
    AND?: sedesScalarWhereWithAggregatesInput | sedesScalarWhereWithAggregatesInput[]
    OR?: sedesScalarWhereWithAggregatesInput[]
    NOT?: sedesScalarWhereWithAggregatesInput | sedesScalarWhereWithAggregatesInput[]
    id_sedes?: BigIntWithAggregatesFilter<"sedes"> | bigint | number
    nombre?: StringWithAggregatesFilter<"sedes"> | string
    departamento?: StringWithAggregatesFilter<"sedes"> | string
    localidad?: StringNullableWithAggregatesFilter<"sedes"> | string | null
    activo?: BoolWithAggregatesFilter<"sedes"> | boolean
    codigo_sede?: StringNullableWithAggregatesFilter<"sedes"> | string | null
    direccion?: StringNullableWithAggregatesFilter<"sedes"> | string | null
    empresa_id?: BigIntNullableWithAggregatesFilter<"sedes"> | bigint | number | null
    fecha_creacion?: DateTimeWithAggregatesFilter<"sedes"> | Date | string
    telefono?: StringNullableWithAggregatesFilter<"sedes"> | string | null
  }

  export type almacenesWhereInput = {
    AND?: almacenesWhereInput | almacenesWhereInput[]
    OR?: almacenesWhereInput[]
    NOT?: almacenesWhereInput | almacenesWhereInput[]
    id_almacen?: BigIntFilter<"almacenes"> | bigint | number
    sede_id?: BigIntFilter<"almacenes"> | bigint | number
    departamento?: StringFilter<"almacenes"> | string
    codigo_almacen?: StringNullableFilter<"almacenes"> | string | null
    nombre?: StringFilter<"almacenes"> | string
    descripcion?: StringNullableFilter<"almacenes"> | string | null
    capacidad?: DecimalNullableFilter<"almacenes"> | Decimal | DecimalJsLike | number | string | null
    unidad_medida?: StringNullableFilter<"almacenes"> | string | null
    responsable?: StringNullableFilter<"almacenes"> | string | null
    activo?: BoolFilter<"almacenes"> | boolean
    fecha_creacion?: DateTimeFilter<"almacenes"> | Date | string
    sedes?: XOR<SedesScalarRelationFilter, sedesWhereInput>
    equipos?: EquiposListRelationFilter
  }

  export type almacenesOrderByWithRelationInput = {
    id_almacen?: SortOrder
    sede_id?: SortOrder
    departamento?: SortOrder
    codigo_almacen?: SortOrderInput | SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    capacidad?: SortOrderInput | SortOrder
    unidad_medida?: SortOrderInput | SortOrder
    responsable?: SortOrderInput | SortOrder
    activo?: SortOrder
    fecha_creacion?: SortOrder
    sedes?: sedesOrderByWithRelationInput
    equipos?: equiposOrderByRelationAggregateInput
  }

  export type almacenesWhereUniqueInput = Prisma.AtLeast<{
    id_almacen?: bigint | number
    AND?: almacenesWhereInput | almacenesWhereInput[]
    OR?: almacenesWhereInput[]
    NOT?: almacenesWhereInput | almacenesWhereInput[]
    sede_id?: BigIntFilter<"almacenes"> | bigint | number
    departamento?: StringFilter<"almacenes"> | string
    codigo_almacen?: StringNullableFilter<"almacenes"> | string | null
    nombre?: StringFilter<"almacenes"> | string
    descripcion?: StringNullableFilter<"almacenes"> | string | null
    capacidad?: DecimalNullableFilter<"almacenes"> | Decimal | DecimalJsLike | number | string | null
    unidad_medida?: StringNullableFilter<"almacenes"> | string | null
    responsable?: StringNullableFilter<"almacenes"> | string | null
    activo?: BoolFilter<"almacenes"> | boolean
    fecha_creacion?: DateTimeFilter<"almacenes"> | Date | string
    sedes?: XOR<SedesScalarRelationFilter, sedesWhereInput>
    equipos?: EquiposListRelationFilter
  }, "id_almacen">

  export type almacenesOrderByWithAggregationInput = {
    id_almacen?: SortOrder
    sede_id?: SortOrder
    departamento?: SortOrder
    codigo_almacen?: SortOrderInput | SortOrder
    nombre?: SortOrder
    descripcion?: SortOrderInput | SortOrder
    capacidad?: SortOrderInput | SortOrder
    unidad_medida?: SortOrderInput | SortOrder
    responsable?: SortOrderInput | SortOrder
    activo?: SortOrder
    fecha_creacion?: SortOrder
    _count?: almacenesCountOrderByAggregateInput
    _avg?: almacenesAvgOrderByAggregateInput
    _max?: almacenesMaxOrderByAggregateInput
    _min?: almacenesMinOrderByAggregateInput
    _sum?: almacenesSumOrderByAggregateInput
  }

  export type almacenesScalarWhereWithAggregatesInput = {
    AND?: almacenesScalarWhereWithAggregatesInput | almacenesScalarWhereWithAggregatesInput[]
    OR?: almacenesScalarWhereWithAggregatesInput[]
    NOT?: almacenesScalarWhereWithAggregatesInput | almacenesScalarWhereWithAggregatesInput[]
    id_almacen?: BigIntWithAggregatesFilter<"almacenes"> | bigint | number
    sede_id?: BigIntWithAggregatesFilter<"almacenes"> | bigint | number
    departamento?: StringWithAggregatesFilter<"almacenes"> | string
    codigo_almacen?: StringNullableWithAggregatesFilter<"almacenes"> | string | null
    nombre?: StringWithAggregatesFilter<"almacenes"> | string
    descripcion?: StringNullableWithAggregatesFilter<"almacenes"> | string | null
    capacidad?: DecimalNullableWithAggregatesFilter<"almacenes"> | Decimal | DecimalJsLike | number | string | null
    unidad_medida?: StringNullableWithAggregatesFilter<"almacenes"> | string | null
    responsable?: StringNullableWithAggregatesFilter<"almacenes"> | string | null
    activo?: BoolWithAggregatesFilter<"almacenes"> | boolean
    fecha_creacion?: DateTimeWithAggregatesFilter<"almacenes"> | Date | string
  }

  export type tipos_de_equiposWhereInput = {
    AND?: tipos_de_equiposWhereInput | tipos_de_equiposWhereInput[]
    OR?: tipos_de_equiposWhereInput[]
    NOT?: tipos_de_equiposWhereInput | tipos_de_equiposWhereInput[]
    id_tipos_equipos?: BigIntFilter<"tipos_de_equipos"> | bigint | number
    nombre?: StringFilter<"tipos_de_equipos"> | string
    equipos?: EquiposListRelationFilter
  }

  export type tipos_de_equiposOrderByWithRelationInput = {
    id_tipos_equipos?: SortOrder
    nombre?: SortOrder
    equipos?: equiposOrderByRelationAggregateInput
  }

  export type tipos_de_equiposWhereUniqueInput = Prisma.AtLeast<{
    id_tipos_equipos?: bigint | number
    nombre?: string
    AND?: tipos_de_equiposWhereInput | tipos_de_equiposWhereInput[]
    OR?: tipos_de_equiposWhereInput[]
    NOT?: tipos_de_equiposWhereInput | tipos_de_equiposWhereInput[]
    equipos?: EquiposListRelationFilter
  }, "id_tipos_equipos" | "nombre">

  export type tipos_de_equiposOrderByWithAggregationInput = {
    id_tipos_equipos?: SortOrder
    nombre?: SortOrder
    _count?: tipos_de_equiposCountOrderByAggregateInput
    _avg?: tipos_de_equiposAvgOrderByAggregateInput
    _max?: tipos_de_equiposMaxOrderByAggregateInput
    _min?: tipos_de_equiposMinOrderByAggregateInput
    _sum?: tipos_de_equiposSumOrderByAggregateInput
  }

  export type tipos_de_equiposScalarWhereWithAggregatesInput = {
    AND?: tipos_de_equiposScalarWhereWithAggregatesInput | tipos_de_equiposScalarWhereWithAggregatesInput[]
    OR?: tipos_de_equiposScalarWhereWithAggregatesInput[]
    NOT?: tipos_de_equiposScalarWhereWithAggregatesInput | tipos_de_equiposScalarWhereWithAggregatesInput[]
    id_tipos_equipos?: BigIntWithAggregatesFilter<"tipos_de_equipos"> | bigint | number
    nombre?: StringWithAggregatesFilter<"tipos_de_equipos"> | string
  }

  export type empresasCreateInput = {
    id_empresa?: bigint | number
    codigo_empresa: string
    nombre: string
    razon_social?: string | null
    nit?: string | null
    telefono?: string | null
    email?: string | null
    direccion?: string | null
    activo?: boolean
    fecha_creacion?: Date | string
    sedes?: sedesCreateNestedManyWithoutEmpresasInput
  }

  export type empresasUncheckedCreateInput = {
    id_empresa?: bigint | number
    codigo_empresa: string
    nombre: string
    razon_social?: string | null
    nit?: string | null
    telefono?: string | null
    email?: string | null
    direccion?: string | null
    activo?: boolean
    fecha_creacion?: Date | string
    sedes?: sedesUncheckedCreateNestedManyWithoutEmpresasInput
  }

  export type empresasUpdateInput = {
    id_empresa?: BigIntFieldUpdateOperationsInput | bigint | number
    codigo_empresa?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    razon_social?: NullableStringFieldUpdateOperationsInput | string | null
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    sedes?: sedesUpdateManyWithoutEmpresasNestedInput
  }

  export type empresasUncheckedUpdateInput = {
    id_empresa?: BigIntFieldUpdateOperationsInput | bigint | number
    codigo_empresa?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    razon_social?: NullableStringFieldUpdateOperationsInput | string | null
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    sedes?: sedesUncheckedUpdateManyWithoutEmpresasNestedInput
  }

  export type empresasCreateManyInput = {
    id_empresa?: bigint | number
    codigo_empresa: string
    nombre: string
    razon_social?: string | null
    nit?: string | null
    telefono?: string | null
    email?: string | null
    direccion?: string | null
    activo?: boolean
    fecha_creacion?: Date | string
  }

  export type empresasUpdateManyMutationInput = {
    id_empresa?: BigIntFieldUpdateOperationsInput | bigint | number
    codigo_empresa?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    razon_social?: NullableStringFieldUpdateOperationsInput | string | null
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type empresasUncheckedUpdateManyInput = {
    id_empresa?: BigIntFieldUpdateOperationsInput | bigint | number
    codigo_empresa?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    razon_social?: NullableStringFieldUpdateOperationsInput | string | null
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type empleadosCreateInput = {
    id_empleados?: bigint | number
    nombre_completo: string
    cedula: string
    equipos?: equiposCreateNestedManyWithoutEmpleadosInput
  }

  export type empleadosUncheckedCreateInput = {
    id_empleados?: bigint | number
    nombre_completo: string
    cedula: string
    equipos?: equiposUncheckedCreateNestedManyWithoutEmpleadosInput
  }

  export type empleadosUpdateInput = {
    id_empleados?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre_completo?: StringFieldUpdateOperationsInput | string
    cedula?: StringFieldUpdateOperationsInput | string
    equipos?: equiposUpdateManyWithoutEmpleadosNestedInput
  }

  export type empleadosUncheckedUpdateInput = {
    id_empleados?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre_completo?: StringFieldUpdateOperationsInput | string
    cedula?: StringFieldUpdateOperationsInput | string
    equipos?: equiposUncheckedUpdateManyWithoutEmpleadosNestedInput
  }

  export type empleadosCreateManyInput = {
    id_empleados?: bigint | number
    nombre_completo: string
    cedula: string
  }

  export type empleadosUpdateManyMutationInput = {
    id_empleados?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre_completo?: StringFieldUpdateOperationsInput | string
    cedula?: StringFieldUpdateOperationsInput | string
  }

  export type empleadosUncheckedUpdateManyInput = {
    id_empleados?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre_completo?: StringFieldUpdateOperationsInput | string
    cedula?: StringFieldUpdateOperationsInput | string
  }

  export type equiposCreateInput = {
    id_equipos?: string
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacenes?: almacenesCreateNestedOneWithoutEquiposInput
    empleados?: empleadosCreateNestedOneWithoutEquiposInput
    marcas?: marcasCreateNestedOneWithoutEquiposInput
    sedes?: sedesCreateNestedOneWithoutEquiposInput
    tipos_de_equipos?: tipos_de_equiposCreateNestedOneWithoutEquiposInput
  }

  export type equiposUncheckedCreateInput = {
    id_equipos?: string
    tipo_id?: bigint | number | null
    marca_id?: bigint | number | null
    sede_id?: bigint | number | null
    empleado_id?: bigint | number | null
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacen_id?: bigint | number | null
  }

  export type equiposUpdateInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacenes?: almacenesUpdateOneWithoutEquiposNestedInput
    empleados?: empleadosUpdateOneWithoutEquiposNestedInput
    marcas?: marcasUpdateOneWithoutEquiposNestedInput
    sedes?: sedesUpdateOneWithoutEquiposNestedInput
    tipos_de_equipos?: tipos_de_equiposUpdateOneWithoutEquiposNestedInput
  }

  export type equiposUncheckedUpdateInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    tipo_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    marca_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    sede_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    empleado_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacen_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
  }

  export type equiposCreateManyInput = {
    id_equipos?: string
    tipo_id?: bigint | number | null
    marca_id?: bigint | number | null
    sede_id?: bigint | number | null
    empleado_id?: bigint | number | null
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacen_id?: bigint | number | null
  }

  export type equiposUpdateManyMutationInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type equiposUncheckedUpdateManyInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    tipo_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    marca_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    sede_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    empleado_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacen_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
  }

  export type marcasCreateInput = {
    id_marca?: bigint | number
    nombre: string
    equipos?: equiposCreateNestedManyWithoutMarcasInput
  }

  export type marcasUncheckedCreateInput = {
    id_marca?: bigint | number
    nombre: string
    equipos?: equiposUncheckedCreateNestedManyWithoutMarcasInput
  }

  export type marcasUpdateInput = {
    id_marca?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    equipos?: equiposUpdateManyWithoutMarcasNestedInput
  }

  export type marcasUncheckedUpdateInput = {
    id_marca?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    equipos?: equiposUncheckedUpdateManyWithoutMarcasNestedInput
  }

  export type marcasCreateManyInput = {
    id_marca?: bigint | number
    nombre: string
  }

  export type marcasUpdateManyMutationInput = {
    id_marca?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type marcasUncheckedUpdateManyInput = {
    id_marca?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type sedesCreateInput = {
    id_sedes?: bigint | number
    nombre: string
    departamento: string
    localidad?: string | null
    activo?: boolean
    codigo_sede?: string | null
    direccion?: string | null
    fecha_creacion?: Date | string
    telefono?: string | null
    almacenes?: almacenesCreateNestedManyWithoutSedesInput
    equipos?: equiposCreateNestedManyWithoutSedesInput
    empresas?: empresasCreateNestedOneWithoutSedesInput
  }

  export type sedesUncheckedCreateInput = {
    id_sedes?: bigint | number
    nombre: string
    departamento: string
    localidad?: string | null
    activo?: boolean
    codigo_sede?: string | null
    direccion?: string | null
    empresa_id?: bigint | number | null
    fecha_creacion?: Date | string
    telefono?: string | null
    almacenes?: almacenesUncheckedCreateNestedManyWithoutSedesInput
    equipos?: equiposUncheckedCreateNestedManyWithoutSedesInput
  }

  export type sedesUpdateInput = {
    id_sedes?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    localidad?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    codigo_sede?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    almacenes?: almacenesUpdateManyWithoutSedesNestedInput
    equipos?: equiposUpdateManyWithoutSedesNestedInput
    empresas?: empresasUpdateOneWithoutSedesNestedInput
  }

  export type sedesUncheckedUpdateInput = {
    id_sedes?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    localidad?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    codigo_sede?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    empresa_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    almacenes?: almacenesUncheckedUpdateManyWithoutSedesNestedInput
    equipos?: equiposUncheckedUpdateManyWithoutSedesNestedInput
  }

  export type sedesCreateManyInput = {
    id_sedes?: bigint | number
    nombre: string
    departamento: string
    localidad?: string | null
    activo?: boolean
    codigo_sede?: string | null
    direccion?: string | null
    empresa_id?: bigint | number | null
    fecha_creacion?: Date | string
    telefono?: string | null
  }

  export type sedesUpdateManyMutationInput = {
    id_sedes?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    localidad?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    codigo_sede?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type sedesUncheckedUpdateManyInput = {
    id_sedes?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    localidad?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    codigo_sede?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    empresa_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type almacenesCreateInput = {
    id_almacen?: bigint | number
    departamento: string
    codigo_almacen?: string | null
    nombre: string
    descripcion?: string | null
    capacidad?: Decimal | DecimalJsLike | number | string | null
    unidad_medida?: string | null
    responsable?: string | null
    activo?: boolean
    fecha_creacion?: Date | string
    sedes: sedesCreateNestedOneWithoutAlmacenesInput
    equipos?: equiposCreateNestedManyWithoutAlmacenesInput
  }

  export type almacenesUncheckedCreateInput = {
    id_almacen?: bigint | number
    sede_id: bigint | number
    departamento: string
    codigo_almacen?: string | null
    nombre: string
    descripcion?: string | null
    capacidad?: Decimal | DecimalJsLike | number | string | null
    unidad_medida?: string | null
    responsable?: string | null
    activo?: boolean
    fecha_creacion?: Date | string
    equipos?: equiposUncheckedCreateNestedManyWithoutAlmacenesInput
  }

  export type almacenesUpdateInput = {
    id_almacen?: BigIntFieldUpdateOperationsInput | bigint | number
    departamento?: StringFieldUpdateOperationsInput | string
    codigo_almacen?: NullableStringFieldUpdateOperationsInput | string | null
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    capacidad?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    unidad_medida?: NullableStringFieldUpdateOperationsInput | string | null
    responsable?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    sedes?: sedesUpdateOneRequiredWithoutAlmacenesNestedInput
    equipos?: equiposUpdateManyWithoutAlmacenesNestedInput
  }

  export type almacenesUncheckedUpdateInput = {
    id_almacen?: BigIntFieldUpdateOperationsInput | bigint | number
    sede_id?: BigIntFieldUpdateOperationsInput | bigint | number
    departamento?: StringFieldUpdateOperationsInput | string
    codigo_almacen?: NullableStringFieldUpdateOperationsInput | string | null
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    capacidad?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    unidad_medida?: NullableStringFieldUpdateOperationsInput | string | null
    responsable?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    equipos?: equiposUncheckedUpdateManyWithoutAlmacenesNestedInput
  }

  export type almacenesCreateManyInput = {
    id_almacen?: bigint | number
    sede_id: bigint | number
    departamento: string
    codigo_almacen?: string | null
    nombre: string
    descripcion?: string | null
    capacidad?: Decimal | DecimalJsLike | number | string | null
    unidad_medida?: string | null
    responsable?: string | null
    activo?: boolean
    fecha_creacion?: Date | string
  }

  export type almacenesUpdateManyMutationInput = {
    id_almacen?: BigIntFieldUpdateOperationsInput | bigint | number
    departamento?: StringFieldUpdateOperationsInput | string
    codigo_almacen?: NullableStringFieldUpdateOperationsInput | string | null
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    capacidad?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    unidad_medida?: NullableStringFieldUpdateOperationsInput | string | null
    responsable?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type almacenesUncheckedUpdateManyInput = {
    id_almacen?: BigIntFieldUpdateOperationsInput | bigint | number
    sede_id?: BigIntFieldUpdateOperationsInput | bigint | number
    departamento?: StringFieldUpdateOperationsInput | string
    codigo_almacen?: NullableStringFieldUpdateOperationsInput | string | null
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    capacidad?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    unidad_medida?: NullableStringFieldUpdateOperationsInput | string | null
    responsable?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type tipos_de_equiposCreateInput = {
    id_tipos_equipos?: bigint | number
    nombre: string
    equipos?: equiposCreateNestedManyWithoutTipos_de_equiposInput
  }

  export type tipos_de_equiposUncheckedCreateInput = {
    id_tipos_equipos?: bigint | number
    nombre: string
    equipos?: equiposUncheckedCreateNestedManyWithoutTipos_de_equiposInput
  }

  export type tipos_de_equiposUpdateInput = {
    id_tipos_equipos?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    equipos?: equiposUpdateManyWithoutTipos_de_equiposNestedInput
  }

  export type tipos_de_equiposUncheckedUpdateInput = {
    id_tipos_equipos?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    equipos?: equiposUncheckedUpdateManyWithoutTipos_de_equiposNestedInput
  }

  export type tipos_de_equiposCreateManyInput = {
    id_tipos_equipos?: bigint | number
    nombre: string
  }

  export type tipos_de_equiposUpdateManyMutationInput = {
    id_tipos_equipos?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type tipos_de_equiposUncheckedUpdateManyInput = {
    id_tipos_equipos?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type BigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type SedesListRelationFilter = {
    every?: sedesWhereInput
    some?: sedesWhereInput
    none?: sedesWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type sedesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type empresasCountOrderByAggregateInput = {
    id_empresa?: SortOrder
    codigo_empresa?: SortOrder
    nombre?: SortOrder
    razon_social?: SortOrder
    nit?: SortOrder
    telefono?: SortOrder
    email?: SortOrder
    direccion?: SortOrder
    activo?: SortOrder
    fecha_creacion?: SortOrder
  }

  export type empresasAvgOrderByAggregateInput = {
    id_empresa?: SortOrder
  }

  export type empresasMaxOrderByAggregateInput = {
    id_empresa?: SortOrder
    codigo_empresa?: SortOrder
    nombre?: SortOrder
    razon_social?: SortOrder
    nit?: SortOrder
    telefono?: SortOrder
    email?: SortOrder
    direccion?: SortOrder
    activo?: SortOrder
    fecha_creacion?: SortOrder
  }

  export type empresasMinOrderByAggregateInput = {
    id_empresa?: SortOrder
    codigo_empresa?: SortOrder
    nombre?: SortOrder
    razon_social?: SortOrder
    nit?: SortOrder
    telefono?: SortOrder
    email?: SortOrder
    direccion?: SortOrder
    activo?: SortOrder
    fecha_creacion?: SortOrder
  }

  export type empresasSumOrderByAggregateInput = {
    id_empresa?: SortOrder
  }

  export type BigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type EquiposListRelationFilter = {
    every?: equiposWhereInput
    some?: equiposWhereInput
    none?: equiposWhereInput
  }

  export type equiposOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type empleadosCountOrderByAggregateInput = {
    id_empleados?: SortOrder
    nombre_completo?: SortOrder
    cedula?: SortOrder
  }

  export type empleadosAvgOrderByAggregateInput = {
    id_empleados?: SortOrder
  }

  export type empleadosMaxOrderByAggregateInput = {
    id_empleados?: SortOrder
    nombre_completo?: SortOrder
    cedula?: SortOrder
  }

  export type empleadosMinOrderByAggregateInput = {
    id_empleados?: SortOrder
    nombre_completo?: SortOrder
    cedula?: SortOrder
  }

  export type empleadosSumOrderByAggregateInput = {
    id_empleados?: SortOrder
  }

  export type UuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type BigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type AlmacenesNullableScalarRelationFilter = {
    is?: almacenesWhereInput | null
    isNot?: almacenesWhereInput | null
  }

  export type EmpleadosNullableScalarRelationFilter = {
    is?: empleadosWhereInput | null
    isNot?: empleadosWhereInput | null
  }

  export type MarcasNullableScalarRelationFilter = {
    is?: marcasWhereInput | null
    isNot?: marcasWhereInput | null
  }

  export type SedesNullableScalarRelationFilter = {
    is?: sedesWhereInput | null
    isNot?: sedesWhereInput | null
  }

  export type Tipos_de_equiposNullableScalarRelationFilter = {
    is?: tipos_de_equiposWhereInput | null
    isNot?: tipos_de_equiposWhereInput | null
  }

  export type equiposCountOrderByAggregateInput = {
    id_equipos?: SortOrder
    tipo_id?: SortOrder
    marca_id?: SortOrder
    sede_id?: SortOrder
    empleado_id?: SortOrder
    modelo?: SortOrder
    serial?: SortOrder
    numero_activo?: SortOrder
    hostname?: SortOrder
    ip_address?: SortOrder
    tipo_ip?: SortOrder
    estado?: SortOrder
    usuario_pc?: SortOrder
    procesador?: SortOrder
    ram?: SortOrder
    disco?: SortOrder
    sistema_operativo?: SortOrder
    observaciones?: SortOrder
    fecha_compra?: SortOrder
    fecha_registro?: SortOrder
    fecha_ultima_actualizacion?: SortOrder
    almacen_id?: SortOrder
  }

  export type equiposAvgOrderByAggregateInput = {
    tipo_id?: SortOrder
    marca_id?: SortOrder
    sede_id?: SortOrder
    empleado_id?: SortOrder
    almacen_id?: SortOrder
  }

  export type equiposMaxOrderByAggregateInput = {
    id_equipos?: SortOrder
    tipo_id?: SortOrder
    marca_id?: SortOrder
    sede_id?: SortOrder
    empleado_id?: SortOrder
    modelo?: SortOrder
    serial?: SortOrder
    numero_activo?: SortOrder
    hostname?: SortOrder
    ip_address?: SortOrder
    tipo_ip?: SortOrder
    estado?: SortOrder
    usuario_pc?: SortOrder
    procesador?: SortOrder
    ram?: SortOrder
    disco?: SortOrder
    sistema_operativo?: SortOrder
    observaciones?: SortOrder
    fecha_compra?: SortOrder
    fecha_registro?: SortOrder
    fecha_ultima_actualizacion?: SortOrder
    almacen_id?: SortOrder
  }

  export type equiposMinOrderByAggregateInput = {
    id_equipos?: SortOrder
    tipo_id?: SortOrder
    marca_id?: SortOrder
    sede_id?: SortOrder
    empleado_id?: SortOrder
    modelo?: SortOrder
    serial?: SortOrder
    numero_activo?: SortOrder
    hostname?: SortOrder
    ip_address?: SortOrder
    tipo_ip?: SortOrder
    estado?: SortOrder
    usuario_pc?: SortOrder
    procesador?: SortOrder
    ram?: SortOrder
    disco?: SortOrder
    sistema_operativo?: SortOrder
    observaciones?: SortOrder
    fecha_compra?: SortOrder
    fecha_registro?: SortOrder
    fecha_ultima_actualizacion?: SortOrder
    almacen_id?: SortOrder
  }

  export type equiposSumOrderByAggregateInput = {
    tipo_id?: SortOrder
    marca_id?: SortOrder
    sede_id?: SortOrder
    empleado_id?: SortOrder
    almacen_id?: SortOrder
  }

  export type UuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    mode?: QueryMode
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type BigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type marcasCountOrderByAggregateInput = {
    id_marca?: SortOrder
    nombre?: SortOrder
  }

  export type marcasAvgOrderByAggregateInput = {
    id_marca?: SortOrder
  }

  export type marcasMaxOrderByAggregateInput = {
    id_marca?: SortOrder
    nombre?: SortOrder
  }

  export type marcasMinOrderByAggregateInput = {
    id_marca?: SortOrder
    nombre?: SortOrder
  }

  export type marcasSumOrderByAggregateInput = {
    id_marca?: SortOrder
  }

  export type AlmacenesListRelationFilter = {
    every?: almacenesWhereInput
    some?: almacenesWhereInput
    none?: almacenesWhereInput
  }

  export type EmpresasNullableScalarRelationFilter = {
    is?: empresasWhereInput | null
    isNot?: empresasWhereInput | null
  }

  export type almacenesOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type sedesCountOrderByAggregateInput = {
    id_sedes?: SortOrder
    nombre?: SortOrder
    departamento?: SortOrder
    localidad?: SortOrder
    activo?: SortOrder
    codigo_sede?: SortOrder
    direccion?: SortOrder
    empresa_id?: SortOrder
    fecha_creacion?: SortOrder
    telefono?: SortOrder
  }

  export type sedesAvgOrderByAggregateInput = {
    id_sedes?: SortOrder
    empresa_id?: SortOrder
  }

  export type sedesMaxOrderByAggregateInput = {
    id_sedes?: SortOrder
    nombre?: SortOrder
    departamento?: SortOrder
    localidad?: SortOrder
    activo?: SortOrder
    codigo_sede?: SortOrder
    direccion?: SortOrder
    empresa_id?: SortOrder
    fecha_creacion?: SortOrder
    telefono?: SortOrder
  }

  export type sedesMinOrderByAggregateInput = {
    id_sedes?: SortOrder
    nombre?: SortOrder
    departamento?: SortOrder
    localidad?: SortOrder
    activo?: SortOrder
    codigo_sede?: SortOrder
    direccion?: SortOrder
    empresa_id?: SortOrder
    fecha_creacion?: SortOrder
    telefono?: SortOrder
  }

  export type sedesSumOrderByAggregateInput = {
    id_sedes?: SortOrder
    empresa_id?: SortOrder
  }

  export type DecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type SedesScalarRelationFilter = {
    is?: sedesWhereInput
    isNot?: sedesWhereInput
  }

  export type almacenesCountOrderByAggregateInput = {
    id_almacen?: SortOrder
    sede_id?: SortOrder
    departamento?: SortOrder
    codigo_almacen?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    capacidad?: SortOrder
    unidad_medida?: SortOrder
    responsable?: SortOrder
    activo?: SortOrder
    fecha_creacion?: SortOrder
  }

  export type almacenesAvgOrderByAggregateInput = {
    id_almacen?: SortOrder
    sede_id?: SortOrder
    capacidad?: SortOrder
  }

  export type almacenesMaxOrderByAggregateInput = {
    id_almacen?: SortOrder
    sede_id?: SortOrder
    departamento?: SortOrder
    codigo_almacen?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    capacidad?: SortOrder
    unidad_medida?: SortOrder
    responsable?: SortOrder
    activo?: SortOrder
    fecha_creacion?: SortOrder
  }

  export type almacenesMinOrderByAggregateInput = {
    id_almacen?: SortOrder
    sede_id?: SortOrder
    departamento?: SortOrder
    codigo_almacen?: SortOrder
    nombre?: SortOrder
    descripcion?: SortOrder
    capacidad?: SortOrder
    unidad_medida?: SortOrder
    responsable?: SortOrder
    activo?: SortOrder
    fecha_creacion?: SortOrder
  }

  export type almacenesSumOrderByAggregateInput = {
    id_almacen?: SortOrder
    sede_id?: SortOrder
    capacidad?: SortOrder
  }

  export type DecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type tipos_de_equiposCountOrderByAggregateInput = {
    id_tipos_equipos?: SortOrder
    nombre?: SortOrder
  }

  export type tipos_de_equiposAvgOrderByAggregateInput = {
    id_tipos_equipos?: SortOrder
  }

  export type tipos_de_equiposMaxOrderByAggregateInput = {
    id_tipos_equipos?: SortOrder
    nombre?: SortOrder
  }

  export type tipos_de_equiposMinOrderByAggregateInput = {
    id_tipos_equipos?: SortOrder
    nombre?: SortOrder
  }

  export type tipos_de_equiposSumOrderByAggregateInput = {
    id_tipos_equipos?: SortOrder
  }

  export type sedesCreateNestedManyWithoutEmpresasInput = {
    create?: XOR<sedesCreateWithoutEmpresasInput, sedesUncheckedCreateWithoutEmpresasInput> | sedesCreateWithoutEmpresasInput[] | sedesUncheckedCreateWithoutEmpresasInput[]
    connectOrCreate?: sedesCreateOrConnectWithoutEmpresasInput | sedesCreateOrConnectWithoutEmpresasInput[]
    createMany?: sedesCreateManyEmpresasInputEnvelope
    connect?: sedesWhereUniqueInput | sedesWhereUniqueInput[]
  }

  export type sedesUncheckedCreateNestedManyWithoutEmpresasInput = {
    create?: XOR<sedesCreateWithoutEmpresasInput, sedesUncheckedCreateWithoutEmpresasInput> | sedesCreateWithoutEmpresasInput[] | sedesUncheckedCreateWithoutEmpresasInput[]
    connectOrCreate?: sedesCreateOrConnectWithoutEmpresasInput | sedesCreateOrConnectWithoutEmpresasInput[]
    createMany?: sedesCreateManyEmpresasInputEnvelope
    connect?: sedesWhereUniqueInput | sedesWhereUniqueInput[]
  }

  export type BigIntFieldUpdateOperationsInput = {
    set?: bigint | number
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type sedesUpdateManyWithoutEmpresasNestedInput = {
    create?: XOR<sedesCreateWithoutEmpresasInput, sedesUncheckedCreateWithoutEmpresasInput> | sedesCreateWithoutEmpresasInput[] | sedesUncheckedCreateWithoutEmpresasInput[]
    connectOrCreate?: sedesCreateOrConnectWithoutEmpresasInput | sedesCreateOrConnectWithoutEmpresasInput[]
    upsert?: sedesUpsertWithWhereUniqueWithoutEmpresasInput | sedesUpsertWithWhereUniqueWithoutEmpresasInput[]
    createMany?: sedesCreateManyEmpresasInputEnvelope
    set?: sedesWhereUniqueInput | sedesWhereUniqueInput[]
    disconnect?: sedesWhereUniqueInput | sedesWhereUniqueInput[]
    delete?: sedesWhereUniqueInput | sedesWhereUniqueInput[]
    connect?: sedesWhereUniqueInput | sedesWhereUniqueInput[]
    update?: sedesUpdateWithWhereUniqueWithoutEmpresasInput | sedesUpdateWithWhereUniqueWithoutEmpresasInput[]
    updateMany?: sedesUpdateManyWithWhereWithoutEmpresasInput | sedesUpdateManyWithWhereWithoutEmpresasInput[]
    deleteMany?: sedesScalarWhereInput | sedesScalarWhereInput[]
  }

  export type sedesUncheckedUpdateManyWithoutEmpresasNestedInput = {
    create?: XOR<sedesCreateWithoutEmpresasInput, sedesUncheckedCreateWithoutEmpresasInput> | sedesCreateWithoutEmpresasInput[] | sedesUncheckedCreateWithoutEmpresasInput[]
    connectOrCreate?: sedesCreateOrConnectWithoutEmpresasInput | sedesCreateOrConnectWithoutEmpresasInput[]
    upsert?: sedesUpsertWithWhereUniqueWithoutEmpresasInput | sedesUpsertWithWhereUniqueWithoutEmpresasInput[]
    createMany?: sedesCreateManyEmpresasInputEnvelope
    set?: sedesWhereUniqueInput | sedesWhereUniqueInput[]
    disconnect?: sedesWhereUniqueInput | sedesWhereUniqueInput[]
    delete?: sedesWhereUniqueInput | sedesWhereUniqueInput[]
    connect?: sedesWhereUniqueInput | sedesWhereUniqueInput[]
    update?: sedesUpdateWithWhereUniqueWithoutEmpresasInput | sedesUpdateWithWhereUniqueWithoutEmpresasInput[]
    updateMany?: sedesUpdateManyWithWhereWithoutEmpresasInput | sedesUpdateManyWithWhereWithoutEmpresasInput[]
    deleteMany?: sedesScalarWhereInput | sedesScalarWhereInput[]
  }

  export type equiposCreateNestedManyWithoutEmpleadosInput = {
    create?: XOR<equiposCreateWithoutEmpleadosInput, equiposUncheckedCreateWithoutEmpleadosInput> | equiposCreateWithoutEmpleadosInput[] | equiposUncheckedCreateWithoutEmpleadosInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutEmpleadosInput | equiposCreateOrConnectWithoutEmpleadosInput[]
    createMany?: equiposCreateManyEmpleadosInputEnvelope
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
  }

  export type equiposUncheckedCreateNestedManyWithoutEmpleadosInput = {
    create?: XOR<equiposCreateWithoutEmpleadosInput, equiposUncheckedCreateWithoutEmpleadosInput> | equiposCreateWithoutEmpleadosInput[] | equiposUncheckedCreateWithoutEmpleadosInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutEmpleadosInput | equiposCreateOrConnectWithoutEmpleadosInput[]
    createMany?: equiposCreateManyEmpleadosInputEnvelope
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
  }

  export type equiposUpdateManyWithoutEmpleadosNestedInput = {
    create?: XOR<equiposCreateWithoutEmpleadosInput, equiposUncheckedCreateWithoutEmpleadosInput> | equiposCreateWithoutEmpleadosInput[] | equiposUncheckedCreateWithoutEmpleadosInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutEmpleadosInput | equiposCreateOrConnectWithoutEmpleadosInput[]
    upsert?: equiposUpsertWithWhereUniqueWithoutEmpleadosInput | equiposUpsertWithWhereUniqueWithoutEmpleadosInput[]
    createMany?: equiposCreateManyEmpleadosInputEnvelope
    set?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    disconnect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    delete?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    update?: equiposUpdateWithWhereUniqueWithoutEmpleadosInput | equiposUpdateWithWhereUniqueWithoutEmpleadosInput[]
    updateMany?: equiposUpdateManyWithWhereWithoutEmpleadosInput | equiposUpdateManyWithWhereWithoutEmpleadosInput[]
    deleteMany?: equiposScalarWhereInput | equiposScalarWhereInput[]
  }

  export type equiposUncheckedUpdateManyWithoutEmpleadosNestedInput = {
    create?: XOR<equiposCreateWithoutEmpleadosInput, equiposUncheckedCreateWithoutEmpleadosInput> | equiposCreateWithoutEmpleadosInput[] | equiposUncheckedCreateWithoutEmpleadosInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutEmpleadosInput | equiposCreateOrConnectWithoutEmpleadosInput[]
    upsert?: equiposUpsertWithWhereUniqueWithoutEmpleadosInput | equiposUpsertWithWhereUniqueWithoutEmpleadosInput[]
    createMany?: equiposCreateManyEmpleadosInputEnvelope
    set?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    disconnect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    delete?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    update?: equiposUpdateWithWhereUniqueWithoutEmpleadosInput | equiposUpdateWithWhereUniqueWithoutEmpleadosInput[]
    updateMany?: equiposUpdateManyWithWhereWithoutEmpleadosInput | equiposUpdateManyWithWhereWithoutEmpleadosInput[]
    deleteMany?: equiposScalarWhereInput | equiposScalarWhereInput[]
  }

  export type almacenesCreateNestedOneWithoutEquiposInput = {
    create?: XOR<almacenesCreateWithoutEquiposInput, almacenesUncheckedCreateWithoutEquiposInput>
    connectOrCreate?: almacenesCreateOrConnectWithoutEquiposInput
    connect?: almacenesWhereUniqueInput
  }

  export type empleadosCreateNestedOneWithoutEquiposInput = {
    create?: XOR<empleadosCreateWithoutEquiposInput, empleadosUncheckedCreateWithoutEquiposInput>
    connectOrCreate?: empleadosCreateOrConnectWithoutEquiposInput
    connect?: empleadosWhereUniqueInput
  }

  export type marcasCreateNestedOneWithoutEquiposInput = {
    create?: XOR<marcasCreateWithoutEquiposInput, marcasUncheckedCreateWithoutEquiposInput>
    connectOrCreate?: marcasCreateOrConnectWithoutEquiposInput
    connect?: marcasWhereUniqueInput
  }

  export type sedesCreateNestedOneWithoutEquiposInput = {
    create?: XOR<sedesCreateWithoutEquiposInput, sedesUncheckedCreateWithoutEquiposInput>
    connectOrCreate?: sedesCreateOrConnectWithoutEquiposInput
    connect?: sedesWhereUniqueInput
  }

  export type tipos_de_equiposCreateNestedOneWithoutEquiposInput = {
    create?: XOR<tipos_de_equiposCreateWithoutEquiposInput, tipos_de_equiposUncheckedCreateWithoutEquiposInput>
    connectOrCreate?: tipos_de_equiposCreateOrConnectWithoutEquiposInput
    connect?: tipos_de_equiposWhereUniqueInput
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type almacenesUpdateOneWithoutEquiposNestedInput = {
    create?: XOR<almacenesCreateWithoutEquiposInput, almacenesUncheckedCreateWithoutEquiposInput>
    connectOrCreate?: almacenesCreateOrConnectWithoutEquiposInput
    upsert?: almacenesUpsertWithoutEquiposInput
    disconnect?: almacenesWhereInput | boolean
    delete?: almacenesWhereInput | boolean
    connect?: almacenesWhereUniqueInput
    update?: XOR<XOR<almacenesUpdateToOneWithWhereWithoutEquiposInput, almacenesUpdateWithoutEquiposInput>, almacenesUncheckedUpdateWithoutEquiposInput>
  }

  export type empleadosUpdateOneWithoutEquiposNestedInput = {
    create?: XOR<empleadosCreateWithoutEquiposInput, empleadosUncheckedCreateWithoutEquiposInput>
    connectOrCreate?: empleadosCreateOrConnectWithoutEquiposInput
    upsert?: empleadosUpsertWithoutEquiposInput
    disconnect?: empleadosWhereInput | boolean
    delete?: empleadosWhereInput | boolean
    connect?: empleadosWhereUniqueInput
    update?: XOR<XOR<empleadosUpdateToOneWithWhereWithoutEquiposInput, empleadosUpdateWithoutEquiposInput>, empleadosUncheckedUpdateWithoutEquiposInput>
  }

  export type marcasUpdateOneWithoutEquiposNestedInput = {
    create?: XOR<marcasCreateWithoutEquiposInput, marcasUncheckedCreateWithoutEquiposInput>
    connectOrCreate?: marcasCreateOrConnectWithoutEquiposInput
    upsert?: marcasUpsertWithoutEquiposInput
    disconnect?: marcasWhereInput | boolean
    delete?: marcasWhereInput | boolean
    connect?: marcasWhereUniqueInput
    update?: XOR<XOR<marcasUpdateToOneWithWhereWithoutEquiposInput, marcasUpdateWithoutEquiposInput>, marcasUncheckedUpdateWithoutEquiposInput>
  }

  export type sedesUpdateOneWithoutEquiposNestedInput = {
    create?: XOR<sedesCreateWithoutEquiposInput, sedesUncheckedCreateWithoutEquiposInput>
    connectOrCreate?: sedesCreateOrConnectWithoutEquiposInput
    upsert?: sedesUpsertWithoutEquiposInput
    disconnect?: sedesWhereInput | boolean
    delete?: sedesWhereInput | boolean
    connect?: sedesWhereUniqueInput
    update?: XOR<XOR<sedesUpdateToOneWithWhereWithoutEquiposInput, sedesUpdateWithoutEquiposInput>, sedesUncheckedUpdateWithoutEquiposInput>
  }

  export type tipos_de_equiposUpdateOneWithoutEquiposNestedInput = {
    create?: XOR<tipos_de_equiposCreateWithoutEquiposInput, tipos_de_equiposUncheckedCreateWithoutEquiposInput>
    connectOrCreate?: tipos_de_equiposCreateOrConnectWithoutEquiposInput
    upsert?: tipos_de_equiposUpsertWithoutEquiposInput
    disconnect?: tipos_de_equiposWhereInput | boolean
    delete?: tipos_de_equiposWhereInput | boolean
    connect?: tipos_de_equiposWhereUniqueInput
    update?: XOR<XOR<tipos_de_equiposUpdateToOneWithWhereWithoutEquiposInput, tipos_de_equiposUpdateWithoutEquiposInput>, tipos_de_equiposUncheckedUpdateWithoutEquiposInput>
  }

  export type NullableBigIntFieldUpdateOperationsInput = {
    set?: bigint | number | null
    increment?: bigint | number
    decrement?: bigint | number
    multiply?: bigint | number
    divide?: bigint | number
  }

  export type equiposCreateNestedManyWithoutMarcasInput = {
    create?: XOR<equiposCreateWithoutMarcasInput, equiposUncheckedCreateWithoutMarcasInput> | equiposCreateWithoutMarcasInput[] | equiposUncheckedCreateWithoutMarcasInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutMarcasInput | equiposCreateOrConnectWithoutMarcasInput[]
    createMany?: equiposCreateManyMarcasInputEnvelope
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
  }

  export type equiposUncheckedCreateNestedManyWithoutMarcasInput = {
    create?: XOR<equiposCreateWithoutMarcasInput, equiposUncheckedCreateWithoutMarcasInput> | equiposCreateWithoutMarcasInput[] | equiposUncheckedCreateWithoutMarcasInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutMarcasInput | equiposCreateOrConnectWithoutMarcasInput[]
    createMany?: equiposCreateManyMarcasInputEnvelope
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
  }

  export type equiposUpdateManyWithoutMarcasNestedInput = {
    create?: XOR<equiposCreateWithoutMarcasInput, equiposUncheckedCreateWithoutMarcasInput> | equiposCreateWithoutMarcasInput[] | equiposUncheckedCreateWithoutMarcasInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutMarcasInput | equiposCreateOrConnectWithoutMarcasInput[]
    upsert?: equiposUpsertWithWhereUniqueWithoutMarcasInput | equiposUpsertWithWhereUniqueWithoutMarcasInput[]
    createMany?: equiposCreateManyMarcasInputEnvelope
    set?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    disconnect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    delete?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    update?: equiposUpdateWithWhereUniqueWithoutMarcasInput | equiposUpdateWithWhereUniqueWithoutMarcasInput[]
    updateMany?: equiposUpdateManyWithWhereWithoutMarcasInput | equiposUpdateManyWithWhereWithoutMarcasInput[]
    deleteMany?: equiposScalarWhereInput | equiposScalarWhereInput[]
  }

  export type equiposUncheckedUpdateManyWithoutMarcasNestedInput = {
    create?: XOR<equiposCreateWithoutMarcasInput, equiposUncheckedCreateWithoutMarcasInput> | equiposCreateWithoutMarcasInput[] | equiposUncheckedCreateWithoutMarcasInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutMarcasInput | equiposCreateOrConnectWithoutMarcasInput[]
    upsert?: equiposUpsertWithWhereUniqueWithoutMarcasInput | equiposUpsertWithWhereUniqueWithoutMarcasInput[]
    createMany?: equiposCreateManyMarcasInputEnvelope
    set?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    disconnect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    delete?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    update?: equiposUpdateWithWhereUniqueWithoutMarcasInput | equiposUpdateWithWhereUniqueWithoutMarcasInput[]
    updateMany?: equiposUpdateManyWithWhereWithoutMarcasInput | equiposUpdateManyWithWhereWithoutMarcasInput[]
    deleteMany?: equiposScalarWhereInput | equiposScalarWhereInput[]
  }

  export type almacenesCreateNestedManyWithoutSedesInput = {
    create?: XOR<almacenesCreateWithoutSedesInput, almacenesUncheckedCreateWithoutSedesInput> | almacenesCreateWithoutSedesInput[] | almacenesUncheckedCreateWithoutSedesInput[]
    connectOrCreate?: almacenesCreateOrConnectWithoutSedesInput | almacenesCreateOrConnectWithoutSedesInput[]
    createMany?: almacenesCreateManySedesInputEnvelope
    connect?: almacenesWhereUniqueInput | almacenesWhereUniqueInput[]
  }

  export type equiposCreateNestedManyWithoutSedesInput = {
    create?: XOR<equiposCreateWithoutSedesInput, equiposUncheckedCreateWithoutSedesInput> | equiposCreateWithoutSedesInput[] | equiposUncheckedCreateWithoutSedesInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutSedesInput | equiposCreateOrConnectWithoutSedesInput[]
    createMany?: equiposCreateManySedesInputEnvelope
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
  }

  export type empresasCreateNestedOneWithoutSedesInput = {
    create?: XOR<empresasCreateWithoutSedesInput, empresasUncheckedCreateWithoutSedesInput>
    connectOrCreate?: empresasCreateOrConnectWithoutSedesInput
    connect?: empresasWhereUniqueInput
  }

  export type almacenesUncheckedCreateNestedManyWithoutSedesInput = {
    create?: XOR<almacenesCreateWithoutSedesInput, almacenesUncheckedCreateWithoutSedesInput> | almacenesCreateWithoutSedesInput[] | almacenesUncheckedCreateWithoutSedesInput[]
    connectOrCreate?: almacenesCreateOrConnectWithoutSedesInput | almacenesCreateOrConnectWithoutSedesInput[]
    createMany?: almacenesCreateManySedesInputEnvelope
    connect?: almacenesWhereUniqueInput | almacenesWhereUniqueInput[]
  }

  export type equiposUncheckedCreateNestedManyWithoutSedesInput = {
    create?: XOR<equiposCreateWithoutSedesInput, equiposUncheckedCreateWithoutSedesInput> | equiposCreateWithoutSedesInput[] | equiposUncheckedCreateWithoutSedesInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutSedesInput | equiposCreateOrConnectWithoutSedesInput[]
    createMany?: equiposCreateManySedesInputEnvelope
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
  }

  export type almacenesUpdateManyWithoutSedesNestedInput = {
    create?: XOR<almacenesCreateWithoutSedesInput, almacenesUncheckedCreateWithoutSedesInput> | almacenesCreateWithoutSedesInput[] | almacenesUncheckedCreateWithoutSedesInput[]
    connectOrCreate?: almacenesCreateOrConnectWithoutSedesInput | almacenesCreateOrConnectWithoutSedesInput[]
    upsert?: almacenesUpsertWithWhereUniqueWithoutSedesInput | almacenesUpsertWithWhereUniqueWithoutSedesInput[]
    createMany?: almacenesCreateManySedesInputEnvelope
    set?: almacenesWhereUniqueInput | almacenesWhereUniqueInput[]
    disconnect?: almacenesWhereUniqueInput | almacenesWhereUniqueInput[]
    delete?: almacenesWhereUniqueInput | almacenesWhereUniqueInput[]
    connect?: almacenesWhereUniqueInput | almacenesWhereUniqueInput[]
    update?: almacenesUpdateWithWhereUniqueWithoutSedesInput | almacenesUpdateWithWhereUniqueWithoutSedesInput[]
    updateMany?: almacenesUpdateManyWithWhereWithoutSedesInput | almacenesUpdateManyWithWhereWithoutSedesInput[]
    deleteMany?: almacenesScalarWhereInput | almacenesScalarWhereInput[]
  }

  export type equiposUpdateManyWithoutSedesNestedInput = {
    create?: XOR<equiposCreateWithoutSedesInput, equiposUncheckedCreateWithoutSedesInput> | equiposCreateWithoutSedesInput[] | equiposUncheckedCreateWithoutSedesInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutSedesInput | equiposCreateOrConnectWithoutSedesInput[]
    upsert?: equiposUpsertWithWhereUniqueWithoutSedesInput | equiposUpsertWithWhereUniqueWithoutSedesInput[]
    createMany?: equiposCreateManySedesInputEnvelope
    set?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    disconnect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    delete?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    update?: equiposUpdateWithWhereUniqueWithoutSedesInput | equiposUpdateWithWhereUniqueWithoutSedesInput[]
    updateMany?: equiposUpdateManyWithWhereWithoutSedesInput | equiposUpdateManyWithWhereWithoutSedesInput[]
    deleteMany?: equiposScalarWhereInput | equiposScalarWhereInput[]
  }

  export type empresasUpdateOneWithoutSedesNestedInput = {
    create?: XOR<empresasCreateWithoutSedesInput, empresasUncheckedCreateWithoutSedesInput>
    connectOrCreate?: empresasCreateOrConnectWithoutSedesInput
    upsert?: empresasUpsertWithoutSedesInput
    disconnect?: empresasWhereInput | boolean
    delete?: empresasWhereInput | boolean
    connect?: empresasWhereUniqueInput
    update?: XOR<XOR<empresasUpdateToOneWithWhereWithoutSedesInput, empresasUpdateWithoutSedesInput>, empresasUncheckedUpdateWithoutSedesInput>
  }

  export type almacenesUncheckedUpdateManyWithoutSedesNestedInput = {
    create?: XOR<almacenesCreateWithoutSedesInput, almacenesUncheckedCreateWithoutSedesInput> | almacenesCreateWithoutSedesInput[] | almacenesUncheckedCreateWithoutSedesInput[]
    connectOrCreate?: almacenesCreateOrConnectWithoutSedesInput | almacenesCreateOrConnectWithoutSedesInput[]
    upsert?: almacenesUpsertWithWhereUniqueWithoutSedesInput | almacenesUpsertWithWhereUniqueWithoutSedesInput[]
    createMany?: almacenesCreateManySedesInputEnvelope
    set?: almacenesWhereUniqueInput | almacenesWhereUniqueInput[]
    disconnect?: almacenesWhereUniqueInput | almacenesWhereUniqueInput[]
    delete?: almacenesWhereUniqueInput | almacenesWhereUniqueInput[]
    connect?: almacenesWhereUniqueInput | almacenesWhereUniqueInput[]
    update?: almacenesUpdateWithWhereUniqueWithoutSedesInput | almacenesUpdateWithWhereUniqueWithoutSedesInput[]
    updateMany?: almacenesUpdateManyWithWhereWithoutSedesInput | almacenesUpdateManyWithWhereWithoutSedesInput[]
    deleteMany?: almacenesScalarWhereInput | almacenesScalarWhereInput[]
  }

  export type equiposUncheckedUpdateManyWithoutSedesNestedInput = {
    create?: XOR<equiposCreateWithoutSedesInput, equiposUncheckedCreateWithoutSedesInput> | equiposCreateWithoutSedesInput[] | equiposUncheckedCreateWithoutSedesInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutSedesInput | equiposCreateOrConnectWithoutSedesInput[]
    upsert?: equiposUpsertWithWhereUniqueWithoutSedesInput | equiposUpsertWithWhereUniqueWithoutSedesInput[]
    createMany?: equiposCreateManySedesInputEnvelope
    set?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    disconnect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    delete?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    update?: equiposUpdateWithWhereUniqueWithoutSedesInput | equiposUpdateWithWhereUniqueWithoutSedesInput[]
    updateMany?: equiposUpdateManyWithWhereWithoutSedesInput | equiposUpdateManyWithWhereWithoutSedesInput[]
    deleteMany?: equiposScalarWhereInput | equiposScalarWhereInput[]
  }

  export type sedesCreateNestedOneWithoutAlmacenesInput = {
    create?: XOR<sedesCreateWithoutAlmacenesInput, sedesUncheckedCreateWithoutAlmacenesInput>
    connectOrCreate?: sedesCreateOrConnectWithoutAlmacenesInput
    connect?: sedesWhereUniqueInput
  }

  export type equiposCreateNestedManyWithoutAlmacenesInput = {
    create?: XOR<equiposCreateWithoutAlmacenesInput, equiposUncheckedCreateWithoutAlmacenesInput> | equiposCreateWithoutAlmacenesInput[] | equiposUncheckedCreateWithoutAlmacenesInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutAlmacenesInput | equiposCreateOrConnectWithoutAlmacenesInput[]
    createMany?: equiposCreateManyAlmacenesInputEnvelope
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
  }

  export type equiposUncheckedCreateNestedManyWithoutAlmacenesInput = {
    create?: XOR<equiposCreateWithoutAlmacenesInput, equiposUncheckedCreateWithoutAlmacenesInput> | equiposCreateWithoutAlmacenesInput[] | equiposUncheckedCreateWithoutAlmacenesInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutAlmacenesInput | equiposCreateOrConnectWithoutAlmacenesInput[]
    createMany?: equiposCreateManyAlmacenesInputEnvelope
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
  }

  export type NullableDecimalFieldUpdateOperationsInput = {
    set?: Decimal | DecimalJsLike | number | string | null
    increment?: Decimal | DecimalJsLike | number | string
    decrement?: Decimal | DecimalJsLike | number | string
    multiply?: Decimal | DecimalJsLike | number | string
    divide?: Decimal | DecimalJsLike | number | string
  }

  export type sedesUpdateOneRequiredWithoutAlmacenesNestedInput = {
    create?: XOR<sedesCreateWithoutAlmacenesInput, sedesUncheckedCreateWithoutAlmacenesInput>
    connectOrCreate?: sedesCreateOrConnectWithoutAlmacenesInput
    upsert?: sedesUpsertWithoutAlmacenesInput
    connect?: sedesWhereUniqueInput
    update?: XOR<XOR<sedesUpdateToOneWithWhereWithoutAlmacenesInput, sedesUpdateWithoutAlmacenesInput>, sedesUncheckedUpdateWithoutAlmacenesInput>
  }

  export type equiposUpdateManyWithoutAlmacenesNestedInput = {
    create?: XOR<equiposCreateWithoutAlmacenesInput, equiposUncheckedCreateWithoutAlmacenesInput> | equiposCreateWithoutAlmacenesInput[] | equiposUncheckedCreateWithoutAlmacenesInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutAlmacenesInput | equiposCreateOrConnectWithoutAlmacenesInput[]
    upsert?: equiposUpsertWithWhereUniqueWithoutAlmacenesInput | equiposUpsertWithWhereUniqueWithoutAlmacenesInput[]
    createMany?: equiposCreateManyAlmacenesInputEnvelope
    set?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    disconnect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    delete?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    update?: equiposUpdateWithWhereUniqueWithoutAlmacenesInput | equiposUpdateWithWhereUniqueWithoutAlmacenesInput[]
    updateMany?: equiposUpdateManyWithWhereWithoutAlmacenesInput | equiposUpdateManyWithWhereWithoutAlmacenesInput[]
    deleteMany?: equiposScalarWhereInput | equiposScalarWhereInput[]
  }

  export type equiposUncheckedUpdateManyWithoutAlmacenesNestedInput = {
    create?: XOR<equiposCreateWithoutAlmacenesInput, equiposUncheckedCreateWithoutAlmacenesInput> | equiposCreateWithoutAlmacenesInput[] | equiposUncheckedCreateWithoutAlmacenesInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutAlmacenesInput | equiposCreateOrConnectWithoutAlmacenesInput[]
    upsert?: equiposUpsertWithWhereUniqueWithoutAlmacenesInput | equiposUpsertWithWhereUniqueWithoutAlmacenesInput[]
    createMany?: equiposCreateManyAlmacenesInputEnvelope
    set?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    disconnect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    delete?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    update?: equiposUpdateWithWhereUniqueWithoutAlmacenesInput | equiposUpdateWithWhereUniqueWithoutAlmacenesInput[]
    updateMany?: equiposUpdateManyWithWhereWithoutAlmacenesInput | equiposUpdateManyWithWhereWithoutAlmacenesInput[]
    deleteMany?: equiposScalarWhereInput | equiposScalarWhereInput[]
  }

  export type equiposCreateNestedManyWithoutTipos_de_equiposInput = {
    create?: XOR<equiposCreateWithoutTipos_de_equiposInput, equiposUncheckedCreateWithoutTipos_de_equiposInput> | equiposCreateWithoutTipos_de_equiposInput[] | equiposUncheckedCreateWithoutTipos_de_equiposInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutTipos_de_equiposInput | equiposCreateOrConnectWithoutTipos_de_equiposInput[]
    createMany?: equiposCreateManyTipos_de_equiposInputEnvelope
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
  }

  export type equiposUncheckedCreateNestedManyWithoutTipos_de_equiposInput = {
    create?: XOR<equiposCreateWithoutTipos_de_equiposInput, equiposUncheckedCreateWithoutTipos_de_equiposInput> | equiposCreateWithoutTipos_de_equiposInput[] | equiposUncheckedCreateWithoutTipos_de_equiposInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutTipos_de_equiposInput | equiposCreateOrConnectWithoutTipos_de_equiposInput[]
    createMany?: equiposCreateManyTipos_de_equiposInputEnvelope
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
  }

  export type equiposUpdateManyWithoutTipos_de_equiposNestedInput = {
    create?: XOR<equiposCreateWithoutTipos_de_equiposInput, equiposUncheckedCreateWithoutTipos_de_equiposInput> | equiposCreateWithoutTipos_de_equiposInput[] | equiposUncheckedCreateWithoutTipos_de_equiposInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutTipos_de_equiposInput | equiposCreateOrConnectWithoutTipos_de_equiposInput[]
    upsert?: equiposUpsertWithWhereUniqueWithoutTipos_de_equiposInput | equiposUpsertWithWhereUniqueWithoutTipos_de_equiposInput[]
    createMany?: equiposCreateManyTipos_de_equiposInputEnvelope
    set?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    disconnect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    delete?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    update?: equiposUpdateWithWhereUniqueWithoutTipos_de_equiposInput | equiposUpdateWithWhereUniqueWithoutTipos_de_equiposInput[]
    updateMany?: equiposUpdateManyWithWhereWithoutTipos_de_equiposInput | equiposUpdateManyWithWhereWithoutTipos_de_equiposInput[]
    deleteMany?: equiposScalarWhereInput | equiposScalarWhereInput[]
  }

  export type equiposUncheckedUpdateManyWithoutTipos_de_equiposNestedInput = {
    create?: XOR<equiposCreateWithoutTipos_de_equiposInput, equiposUncheckedCreateWithoutTipos_de_equiposInput> | equiposCreateWithoutTipos_de_equiposInput[] | equiposUncheckedCreateWithoutTipos_de_equiposInput[]
    connectOrCreate?: equiposCreateOrConnectWithoutTipos_de_equiposInput | equiposCreateOrConnectWithoutTipos_de_equiposInput[]
    upsert?: equiposUpsertWithWhereUniqueWithoutTipos_de_equiposInput | equiposUpsertWithWhereUniqueWithoutTipos_de_equiposInput[]
    createMany?: equiposCreateManyTipos_de_equiposInputEnvelope
    set?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    disconnect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    delete?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    connect?: equiposWhereUniqueInput | equiposWhereUniqueInput[]
    update?: equiposUpdateWithWhereUniqueWithoutTipos_de_equiposInput | equiposUpdateWithWhereUniqueWithoutTipos_de_equiposInput[]
    updateMany?: equiposUpdateManyWithWhereWithoutTipos_de_equiposInput | equiposUpdateManyWithWhereWithoutTipos_de_equiposInput[]
    deleteMany?: equiposScalarWhereInput | equiposScalarWhereInput[]
  }

  export type NestedBigIntFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntFilter<$PrismaModel> | bigint | number
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedBigIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel>
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntWithAggregatesFilter<$PrismaModel> | bigint | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedBigIntFilter<$PrismaModel>
    _min?: NestedBigIntFilter<$PrismaModel>
    _max?: NestedBigIntFilter<$PrismaModel>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[] | ListIntFieldRefInput<$PrismaModel>
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedUuidFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidFilter<$PrismaModel> | string
  }

  export type NestedBigIntNullableFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableFilter<$PrismaModel> | bigint | number | null
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedUuidWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[] | ListStringFieldRefInput<$PrismaModel>
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedUuidWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedBigIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: bigint | number | BigIntFieldRefInput<$PrismaModel> | null
    in?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    notIn?: bigint[] | number[] | ListBigIntFieldRefInput<$PrismaModel> | null
    lt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    lte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gt?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    gte?: bigint | number | BigIntFieldRefInput<$PrismaModel>
    not?: NestedBigIntNullableWithAggregatesFilter<$PrismaModel> | bigint | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedBigIntNullableFilter<$PrismaModel>
    _min?: NestedBigIntNullableFilter<$PrismaModel>
    _max?: NestedBigIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedDecimalNullableFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
  }

  export type NestedDecimalNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel> | null
    in?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    notIn?: Decimal[] | DecimalJsLike[] | number[] | string[] | ListDecimalFieldRefInput<$PrismaModel> | null
    lt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    lte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gt?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    gte?: Decimal | DecimalJsLike | number | string | DecimalFieldRefInput<$PrismaModel>
    not?: NestedDecimalNullableWithAggregatesFilter<$PrismaModel> | Decimal | DecimalJsLike | number | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedDecimalNullableFilter<$PrismaModel>
    _sum?: NestedDecimalNullableFilter<$PrismaModel>
    _min?: NestedDecimalNullableFilter<$PrismaModel>
    _max?: NestedDecimalNullableFilter<$PrismaModel>
  }

  export type sedesCreateWithoutEmpresasInput = {
    id_sedes?: bigint | number
    nombre: string
    departamento: string
    localidad?: string | null
    activo?: boolean
    codigo_sede?: string | null
    direccion?: string | null
    fecha_creacion?: Date | string
    telefono?: string | null
    almacenes?: almacenesCreateNestedManyWithoutSedesInput
    equipos?: equiposCreateNestedManyWithoutSedesInput
  }

  export type sedesUncheckedCreateWithoutEmpresasInput = {
    id_sedes?: bigint | number
    nombre: string
    departamento: string
    localidad?: string | null
    activo?: boolean
    codigo_sede?: string | null
    direccion?: string | null
    fecha_creacion?: Date | string
    telefono?: string | null
    almacenes?: almacenesUncheckedCreateNestedManyWithoutSedesInput
    equipos?: equiposUncheckedCreateNestedManyWithoutSedesInput
  }

  export type sedesCreateOrConnectWithoutEmpresasInput = {
    where: sedesWhereUniqueInput
    create: XOR<sedesCreateWithoutEmpresasInput, sedesUncheckedCreateWithoutEmpresasInput>
  }

  export type sedesCreateManyEmpresasInputEnvelope = {
    data: sedesCreateManyEmpresasInput | sedesCreateManyEmpresasInput[]
    skipDuplicates?: boolean
  }

  export type sedesUpsertWithWhereUniqueWithoutEmpresasInput = {
    where: sedesWhereUniqueInput
    update: XOR<sedesUpdateWithoutEmpresasInput, sedesUncheckedUpdateWithoutEmpresasInput>
    create: XOR<sedesCreateWithoutEmpresasInput, sedesUncheckedCreateWithoutEmpresasInput>
  }

  export type sedesUpdateWithWhereUniqueWithoutEmpresasInput = {
    where: sedesWhereUniqueInput
    data: XOR<sedesUpdateWithoutEmpresasInput, sedesUncheckedUpdateWithoutEmpresasInput>
  }

  export type sedesUpdateManyWithWhereWithoutEmpresasInput = {
    where: sedesScalarWhereInput
    data: XOR<sedesUpdateManyMutationInput, sedesUncheckedUpdateManyWithoutEmpresasInput>
  }

  export type sedesScalarWhereInput = {
    AND?: sedesScalarWhereInput | sedesScalarWhereInput[]
    OR?: sedesScalarWhereInput[]
    NOT?: sedesScalarWhereInput | sedesScalarWhereInput[]
    id_sedes?: BigIntFilter<"sedes"> | bigint | number
    nombre?: StringFilter<"sedes"> | string
    departamento?: StringFilter<"sedes"> | string
    localidad?: StringNullableFilter<"sedes"> | string | null
    activo?: BoolFilter<"sedes"> | boolean
    codigo_sede?: StringNullableFilter<"sedes"> | string | null
    direccion?: StringNullableFilter<"sedes"> | string | null
    empresa_id?: BigIntNullableFilter<"sedes"> | bigint | number | null
    fecha_creacion?: DateTimeFilter<"sedes"> | Date | string
    telefono?: StringNullableFilter<"sedes"> | string | null
  }

  export type equiposCreateWithoutEmpleadosInput = {
    id_equipos?: string
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacenes?: almacenesCreateNestedOneWithoutEquiposInput
    marcas?: marcasCreateNestedOneWithoutEquiposInput
    sedes?: sedesCreateNestedOneWithoutEquiposInput
    tipos_de_equipos?: tipos_de_equiposCreateNestedOneWithoutEquiposInput
  }

  export type equiposUncheckedCreateWithoutEmpleadosInput = {
    id_equipos?: string
    tipo_id?: bigint | number | null
    marca_id?: bigint | number | null
    sede_id?: bigint | number | null
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacen_id?: bigint | number | null
  }

  export type equiposCreateOrConnectWithoutEmpleadosInput = {
    where: equiposWhereUniqueInput
    create: XOR<equiposCreateWithoutEmpleadosInput, equiposUncheckedCreateWithoutEmpleadosInput>
  }

  export type equiposCreateManyEmpleadosInputEnvelope = {
    data: equiposCreateManyEmpleadosInput | equiposCreateManyEmpleadosInput[]
    skipDuplicates?: boolean
  }

  export type equiposUpsertWithWhereUniqueWithoutEmpleadosInput = {
    where: equiposWhereUniqueInput
    update: XOR<equiposUpdateWithoutEmpleadosInput, equiposUncheckedUpdateWithoutEmpleadosInput>
    create: XOR<equiposCreateWithoutEmpleadosInput, equiposUncheckedCreateWithoutEmpleadosInput>
  }

  export type equiposUpdateWithWhereUniqueWithoutEmpleadosInput = {
    where: equiposWhereUniqueInput
    data: XOR<equiposUpdateWithoutEmpleadosInput, equiposUncheckedUpdateWithoutEmpleadosInput>
  }

  export type equiposUpdateManyWithWhereWithoutEmpleadosInput = {
    where: equiposScalarWhereInput
    data: XOR<equiposUpdateManyMutationInput, equiposUncheckedUpdateManyWithoutEmpleadosInput>
  }

  export type equiposScalarWhereInput = {
    AND?: equiposScalarWhereInput | equiposScalarWhereInput[]
    OR?: equiposScalarWhereInput[]
    NOT?: equiposScalarWhereInput | equiposScalarWhereInput[]
    id_equipos?: UuidFilter<"equipos"> | string
    tipo_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    marca_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    sede_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    empleado_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
    modelo?: StringNullableFilter<"equipos"> | string | null
    serial?: StringFilter<"equipos"> | string
    numero_activo?: StringNullableFilter<"equipos"> | string | null
    hostname?: StringNullableFilter<"equipos"> | string | null
    ip_address?: StringNullableFilter<"equipos"> | string | null
    tipo_ip?: StringNullableFilter<"equipos"> | string | null
    estado?: StringNullableFilter<"equipos"> | string | null
    usuario_pc?: StringNullableFilter<"equipos"> | string | null
    procesador?: StringNullableFilter<"equipos"> | string | null
    ram?: StringNullableFilter<"equipos"> | string | null
    disco?: StringNullableFilter<"equipos"> | string | null
    sistema_operativo?: StringNullableFilter<"equipos"> | string | null
    observaciones?: StringNullableFilter<"equipos"> | string | null
    fecha_compra?: DateTimeNullableFilter<"equipos"> | Date | string | null
    fecha_registro?: DateTimeNullableFilter<"equipos"> | Date | string | null
    fecha_ultima_actualizacion?: DateTimeNullableFilter<"equipos"> | Date | string | null
    almacen_id?: BigIntNullableFilter<"equipos"> | bigint | number | null
  }

  export type almacenesCreateWithoutEquiposInput = {
    id_almacen?: bigint | number
    departamento: string
    codigo_almacen?: string | null
    nombre: string
    descripcion?: string | null
    capacidad?: Decimal | DecimalJsLike | number | string | null
    unidad_medida?: string | null
    responsable?: string | null
    activo?: boolean
    fecha_creacion?: Date | string
    sedes: sedesCreateNestedOneWithoutAlmacenesInput
  }

  export type almacenesUncheckedCreateWithoutEquiposInput = {
    id_almacen?: bigint | number
    sede_id: bigint | number
    departamento: string
    codigo_almacen?: string | null
    nombre: string
    descripcion?: string | null
    capacidad?: Decimal | DecimalJsLike | number | string | null
    unidad_medida?: string | null
    responsable?: string | null
    activo?: boolean
    fecha_creacion?: Date | string
  }

  export type almacenesCreateOrConnectWithoutEquiposInput = {
    where: almacenesWhereUniqueInput
    create: XOR<almacenesCreateWithoutEquiposInput, almacenesUncheckedCreateWithoutEquiposInput>
  }

  export type empleadosCreateWithoutEquiposInput = {
    id_empleados?: bigint | number
    nombre_completo: string
    cedula: string
  }

  export type empleadosUncheckedCreateWithoutEquiposInput = {
    id_empleados?: bigint | number
    nombre_completo: string
    cedula: string
  }

  export type empleadosCreateOrConnectWithoutEquiposInput = {
    where: empleadosWhereUniqueInput
    create: XOR<empleadosCreateWithoutEquiposInput, empleadosUncheckedCreateWithoutEquiposInput>
  }

  export type marcasCreateWithoutEquiposInput = {
    id_marca?: bigint | number
    nombre: string
  }

  export type marcasUncheckedCreateWithoutEquiposInput = {
    id_marca?: bigint | number
    nombre: string
  }

  export type marcasCreateOrConnectWithoutEquiposInput = {
    where: marcasWhereUniqueInput
    create: XOR<marcasCreateWithoutEquiposInput, marcasUncheckedCreateWithoutEquiposInput>
  }

  export type sedesCreateWithoutEquiposInput = {
    id_sedes?: bigint | number
    nombre: string
    departamento: string
    localidad?: string | null
    activo?: boolean
    codigo_sede?: string | null
    direccion?: string | null
    fecha_creacion?: Date | string
    telefono?: string | null
    almacenes?: almacenesCreateNestedManyWithoutSedesInput
    empresas?: empresasCreateNestedOneWithoutSedesInput
  }

  export type sedesUncheckedCreateWithoutEquiposInput = {
    id_sedes?: bigint | number
    nombre: string
    departamento: string
    localidad?: string | null
    activo?: boolean
    codigo_sede?: string | null
    direccion?: string | null
    empresa_id?: bigint | number | null
    fecha_creacion?: Date | string
    telefono?: string | null
    almacenes?: almacenesUncheckedCreateNestedManyWithoutSedesInput
  }

  export type sedesCreateOrConnectWithoutEquiposInput = {
    where: sedesWhereUniqueInput
    create: XOR<sedesCreateWithoutEquiposInput, sedesUncheckedCreateWithoutEquiposInput>
  }

  export type tipos_de_equiposCreateWithoutEquiposInput = {
    id_tipos_equipos?: bigint | number
    nombre: string
  }

  export type tipos_de_equiposUncheckedCreateWithoutEquiposInput = {
    id_tipos_equipos?: bigint | number
    nombre: string
  }

  export type tipos_de_equiposCreateOrConnectWithoutEquiposInput = {
    where: tipos_de_equiposWhereUniqueInput
    create: XOR<tipos_de_equiposCreateWithoutEquiposInput, tipos_de_equiposUncheckedCreateWithoutEquiposInput>
  }

  export type almacenesUpsertWithoutEquiposInput = {
    update: XOR<almacenesUpdateWithoutEquiposInput, almacenesUncheckedUpdateWithoutEquiposInput>
    create: XOR<almacenesCreateWithoutEquiposInput, almacenesUncheckedCreateWithoutEquiposInput>
    where?: almacenesWhereInput
  }

  export type almacenesUpdateToOneWithWhereWithoutEquiposInput = {
    where?: almacenesWhereInput
    data: XOR<almacenesUpdateWithoutEquiposInput, almacenesUncheckedUpdateWithoutEquiposInput>
  }

  export type almacenesUpdateWithoutEquiposInput = {
    id_almacen?: BigIntFieldUpdateOperationsInput | bigint | number
    departamento?: StringFieldUpdateOperationsInput | string
    codigo_almacen?: NullableStringFieldUpdateOperationsInput | string | null
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    capacidad?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    unidad_medida?: NullableStringFieldUpdateOperationsInput | string | null
    responsable?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    sedes?: sedesUpdateOneRequiredWithoutAlmacenesNestedInput
  }

  export type almacenesUncheckedUpdateWithoutEquiposInput = {
    id_almacen?: BigIntFieldUpdateOperationsInput | bigint | number
    sede_id?: BigIntFieldUpdateOperationsInput | bigint | number
    departamento?: StringFieldUpdateOperationsInput | string
    codigo_almacen?: NullableStringFieldUpdateOperationsInput | string | null
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    capacidad?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    unidad_medida?: NullableStringFieldUpdateOperationsInput | string | null
    responsable?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type empleadosUpsertWithoutEquiposInput = {
    update: XOR<empleadosUpdateWithoutEquiposInput, empleadosUncheckedUpdateWithoutEquiposInput>
    create: XOR<empleadosCreateWithoutEquiposInput, empleadosUncheckedCreateWithoutEquiposInput>
    where?: empleadosWhereInput
  }

  export type empleadosUpdateToOneWithWhereWithoutEquiposInput = {
    where?: empleadosWhereInput
    data: XOR<empleadosUpdateWithoutEquiposInput, empleadosUncheckedUpdateWithoutEquiposInput>
  }

  export type empleadosUpdateWithoutEquiposInput = {
    id_empleados?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre_completo?: StringFieldUpdateOperationsInput | string
    cedula?: StringFieldUpdateOperationsInput | string
  }

  export type empleadosUncheckedUpdateWithoutEquiposInput = {
    id_empleados?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre_completo?: StringFieldUpdateOperationsInput | string
    cedula?: StringFieldUpdateOperationsInput | string
  }

  export type marcasUpsertWithoutEquiposInput = {
    update: XOR<marcasUpdateWithoutEquiposInput, marcasUncheckedUpdateWithoutEquiposInput>
    create: XOR<marcasCreateWithoutEquiposInput, marcasUncheckedCreateWithoutEquiposInput>
    where?: marcasWhereInput
  }

  export type marcasUpdateToOneWithWhereWithoutEquiposInput = {
    where?: marcasWhereInput
    data: XOR<marcasUpdateWithoutEquiposInput, marcasUncheckedUpdateWithoutEquiposInput>
  }

  export type marcasUpdateWithoutEquiposInput = {
    id_marca?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type marcasUncheckedUpdateWithoutEquiposInput = {
    id_marca?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type sedesUpsertWithoutEquiposInput = {
    update: XOR<sedesUpdateWithoutEquiposInput, sedesUncheckedUpdateWithoutEquiposInput>
    create: XOR<sedesCreateWithoutEquiposInput, sedesUncheckedCreateWithoutEquiposInput>
    where?: sedesWhereInput
  }

  export type sedesUpdateToOneWithWhereWithoutEquiposInput = {
    where?: sedesWhereInput
    data: XOR<sedesUpdateWithoutEquiposInput, sedesUncheckedUpdateWithoutEquiposInput>
  }

  export type sedesUpdateWithoutEquiposInput = {
    id_sedes?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    localidad?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    codigo_sede?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    almacenes?: almacenesUpdateManyWithoutSedesNestedInput
    empresas?: empresasUpdateOneWithoutSedesNestedInput
  }

  export type sedesUncheckedUpdateWithoutEquiposInput = {
    id_sedes?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    localidad?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    codigo_sede?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    empresa_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    almacenes?: almacenesUncheckedUpdateManyWithoutSedesNestedInput
  }

  export type tipos_de_equiposUpsertWithoutEquiposInput = {
    update: XOR<tipos_de_equiposUpdateWithoutEquiposInput, tipos_de_equiposUncheckedUpdateWithoutEquiposInput>
    create: XOR<tipos_de_equiposCreateWithoutEquiposInput, tipos_de_equiposUncheckedCreateWithoutEquiposInput>
    where?: tipos_de_equiposWhereInput
  }

  export type tipos_de_equiposUpdateToOneWithWhereWithoutEquiposInput = {
    where?: tipos_de_equiposWhereInput
    data: XOR<tipos_de_equiposUpdateWithoutEquiposInput, tipos_de_equiposUncheckedUpdateWithoutEquiposInput>
  }

  export type tipos_de_equiposUpdateWithoutEquiposInput = {
    id_tipos_equipos?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type tipos_de_equiposUncheckedUpdateWithoutEquiposInput = {
    id_tipos_equipos?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
  }

  export type equiposCreateWithoutMarcasInput = {
    id_equipos?: string
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacenes?: almacenesCreateNestedOneWithoutEquiposInput
    empleados?: empleadosCreateNestedOneWithoutEquiposInput
    sedes?: sedesCreateNestedOneWithoutEquiposInput
    tipos_de_equipos?: tipos_de_equiposCreateNestedOneWithoutEquiposInput
  }

  export type equiposUncheckedCreateWithoutMarcasInput = {
    id_equipos?: string
    tipo_id?: bigint | number | null
    sede_id?: bigint | number | null
    empleado_id?: bigint | number | null
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacen_id?: bigint | number | null
  }

  export type equiposCreateOrConnectWithoutMarcasInput = {
    where: equiposWhereUniqueInput
    create: XOR<equiposCreateWithoutMarcasInput, equiposUncheckedCreateWithoutMarcasInput>
  }

  export type equiposCreateManyMarcasInputEnvelope = {
    data: equiposCreateManyMarcasInput | equiposCreateManyMarcasInput[]
    skipDuplicates?: boolean
  }

  export type equiposUpsertWithWhereUniqueWithoutMarcasInput = {
    where: equiposWhereUniqueInput
    update: XOR<equiposUpdateWithoutMarcasInput, equiposUncheckedUpdateWithoutMarcasInput>
    create: XOR<equiposCreateWithoutMarcasInput, equiposUncheckedCreateWithoutMarcasInput>
  }

  export type equiposUpdateWithWhereUniqueWithoutMarcasInput = {
    where: equiposWhereUniqueInput
    data: XOR<equiposUpdateWithoutMarcasInput, equiposUncheckedUpdateWithoutMarcasInput>
  }

  export type equiposUpdateManyWithWhereWithoutMarcasInput = {
    where: equiposScalarWhereInput
    data: XOR<equiposUpdateManyMutationInput, equiposUncheckedUpdateManyWithoutMarcasInput>
  }

  export type almacenesCreateWithoutSedesInput = {
    id_almacen?: bigint | number
    departamento: string
    codigo_almacen?: string | null
    nombre: string
    descripcion?: string | null
    capacidad?: Decimal | DecimalJsLike | number | string | null
    unidad_medida?: string | null
    responsable?: string | null
    activo?: boolean
    fecha_creacion?: Date | string
    equipos?: equiposCreateNestedManyWithoutAlmacenesInput
  }

  export type almacenesUncheckedCreateWithoutSedesInput = {
    id_almacen?: bigint | number
    departamento: string
    codigo_almacen?: string | null
    nombre: string
    descripcion?: string | null
    capacidad?: Decimal | DecimalJsLike | number | string | null
    unidad_medida?: string | null
    responsable?: string | null
    activo?: boolean
    fecha_creacion?: Date | string
    equipos?: equiposUncheckedCreateNestedManyWithoutAlmacenesInput
  }

  export type almacenesCreateOrConnectWithoutSedesInput = {
    where: almacenesWhereUniqueInput
    create: XOR<almacenesCreateWithoutSedesInput, almacenesUncheckedCreateWithoutSedesInput>
  }

  export type almacenesCreateManySedesInputEnvelope = {
    data: almacenesCreateManySedesInput | almacenesCreateManySedesInput[]
    skipDuplicates?: boolean
  }

  export type equiposCreateWithoutSedesInput = {
    id_equipos?: string
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacenes?: almacenesCreateNestedOneWithoutEquiposInput
    empleados?: empleadosCreateNestedOneWithoutEquiposInput
    marcas?: marcasCreateNestedOneWithoutEquiposInput
    tipos_de_equipos?: tipos_de_equiposCreateNestedOneWithoutEquiposInput
  }

  export type equiposUncheckedCreateWithoutSedesInput = {
    id_equipos?: string
    tipo_id?: bigint | number | null
    marca_id?: bigint | number | null
    empleado_id?: bigint | number | null
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacen_id?: bigint | number | null
  }

  export type equiposCreateOrConnectWithoutSedesInput = {
    where: equiposWhereUniqueInput
    create: XOR<equiposCreateWithoutSedesInput, equiposUncheckedCreateWithoutSedesInput>
  }

  export type equiposCreateManySedesInputEnvelope = {
    data: equiposCreateManySedesInput | equiposCreateManySedesInput[]
    skipDuplicates?: boolean
  }

  export type empresasCreateWithoutSedesInput = {
    id_empresa?: bigint | number
    codigo_empresa: string
    nombre: string
    razon_social?: string | null
    nit?: string | null
    telefono?: string | null
    email?: string | null
    direccion?: string | null
    activo?: boolean
    fecha_creacion?: Date | string
  }

  export type empresasUncheckedCreateWithoutSedesInput = {
    id_empresa?: bigint | number
    codigo_empresa: string
    nombre: string
    razon_social?: string | null
    nit?: string | null
    telefono?: string | null
    email?: string | null
    direccion?: string | null
    activo?: boolean
    fecha_creacion?: Date | string
  }

  export type empresasCreateOrConnectWithoutSedesInput = {
    where: empresasWhereUniqueInput
    create: XOR<empresasCreateWithoutSedesInput, empresasUncheckedCreateWithoutSedesInput>
  }

  export type almacenesUpsertWithWhereUniqueWithoutSedesInput = {
    where: almacenesWhereUniqueInput
    update: XOR<almacenesUpdateWithoutSedesInput, almacenesUncheckedUpdateWithoutSedesInput>
    create: XOR<almacenesCreateWithoutSedesInput, almacenesUncheckedCreateWithoutSedesInput>
  }

  export type almacenesUpdateWithWhereUniqueWithoutSedesInput = {
    where: almacenesWhereUniqueInput
    data: XOR<almacenesUpdateWithoutSedesInput, almacenesUncheckedUpdateWithoutSedesInput>
  }

  export type almacenesUpdateManyWithWhereWithoutSedesInput = {
    where: almacenesScalarWhereInput
    data: XOR<almacenesUpdateManyMutationInput, almacenesUncheckedUpdateManyWithoutSedesInput>
  }

  export type almacenesScalarWhereInput = {
    AND?: almacenesScalarWhereInput | almacenesScalarWhereInput[]
    OR?: almacenesScalarWhereInput[]
    NOT?: almacenesScalarWhereInput | almacenesScalarWhereInput[]
    id_almacen?: BigIntFilter<"almacenes"> | bigint | number
    sede_id?: BigIntFilter<"almacenes"> | bigint | number
    departamento?: StringFilter<"almacenes"> | string
    codigo_almacen?: StringNullableFilter<"almacenes"> | string | null
    nombre?: StringFilter<"almacenes"> | string
    descripcion?: StringNullableFilter<"almacenes"> | string | null
    capacidad?: DecimalNullableFilter<"almacenes"> | Decimal | DecimalJsLike | number | string | null
    unidad_medida?: StringNullableFilter<"almacenes"> | string | null
    responsable?: StringNullableFilter<"almacenes"> | string | null
    activo?: BoolFilter<"almacenes"> | boolean
    fecha_creacion?: DateTimeFilter<"almacenes"> | Date | string
  }

  export type equiposUpsertWithWhereUniqueWithoutSedesInput = {
    where: equiposWhereUniqueInput
    update: XOR<equiposUpdateWithoutSedesInput, equiposUncheckedUpdateWithoutSedesInput>
    create: XOR<equiposCreateWithoutSedesInput, equiposUncheckedCreateWithoutSedesInput>
  }

  export type equiposUpdateWithWhereUniqueWithoutSedesInput = {
    where: equiposWhereUniqueInput
    data: XOR<equiposUpdateWithoutSedesInput, equiposUncheckedUpdateWithoutSedesInput>
  }

  export type equiposUpdateManyWithWhereWithoutSedesInput = {
    where: equiposScalarWhereInput
    data: XOR<equiposUpdateManyMutationInput, equiposUncheckedUpdateManyWithoutSedesInput>
  }

  export type empresasUpsertWithoutSedesInput = {
    update: XOR<empresasUpdateWithoutSedesInput, empresasUncheckedUpdateWithoutSedesInput>
    create: XOR<empresasCreateWithoutSedesInput, empresasUncheckedCreateWithoutSedesInput>
    where?: empresasWhereInput
  }

  export type empresasUpdateToOneWithWhereWithoutSedesInput = {
    where?: empresasWhereInput
    data: XOR<empresasUpdateWithoutSedesInput, empresasUncheckedUpdateWithoutSedesInput>
  }

  export type empresasUpdateWithoutSedesInput = {
    id_empresa?: BigIntFieldUpdateOperationsInput | bigint | number
    codigo_empresa?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    razon_social?: NullableStringFieldUpdateOperationsInput | string | null
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type empresasUncheckedUpdateWithoutSedesInput = {
    id_empresa?: BigIntFieldUpdateOperationsInput | bigint | number
    codigo_empresa?: StringFieldUpdateOperationsInput | string
    nombre?: StringFieldUpdateOperationsInput | string
    razon_social?: NullableStringFieldUpdateOperationsInput | string | null
    nit?: NullableStringFieldUpdateOperationsInput | string | null
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    email?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type sedesCreateWithoutAlmacenesInput = {
    id_sedes?: bigint | number
    nombre: string
    departamento: string
    localidad?: string | null
    activo?: boolean
    codigo_sede?: string | null
    direccion?: string | null
    fecha_creacion?: Date | string
    telefono?: string | null
    equipos?: equiposCreateNestedManyWithoutSedesInput
    empresas?: empresasCreateNestedOneWithoutSedesInput
  }

  export type sedesUncheckedCreateWithoutAlmacenesInput = {
    id_sedes?: bigint | number
    nombre: string
    departamento: string
    localidad?: string | null
    activo?: boolean
    codigo_sede?: string | null
    direccion?: string | null
    empresa_id?: bigint | number | null
    fecha_creacion?: Date | string
    telefono?: string | null
    equipos?: equiposUncheckedCreateNestedManyWithoutSedesInput
  }

  export type sedesCreateOrConnectWithoutAlmacenesInput = {
    where: sedesWhereUniqueInput
    create: XOR<sedesCreateWithoutAlmacenesInput, sedesUncheckedCreateWithoutAlmacenesInput>
  }

  export type equiposCreateWithoutAlmacenesInput = {
    id_equipos?: string
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    empleados?: empleadosCreateNestedOneWithoutEquiposInput
    marcas?: marcasCreateNestedOneWithoutEquiposInput
    sedes?: sedesCreateNestedOneWithoutEquiposInput
    tipos_de_equipos?: tipos_de_equiposCreateNestedOneWithoutEquiposInput
  }

  export type equiposUncheckedCreateWithoutAlmacenesInput = {
    id_equipos?: string
    tipo_id?: bigint | number | null
    marca_id?: bigint | number | null
    sede_id?: bigint | number | null
    empleado_id?: bigint | number | null
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
  }

  export type equiposCreateOrConnectWithoutAlmacenesInput = {
    where: equiposWhereUniqueInput
    create: XOR<equiposCreateWithoutAlmacenesInput, equiposUncheckedCreateWithoutAlmacenesInput>
  }

  export type equiposCreateManyAlmacenesInputEnvelope = {
    data: equiposCreateManyAlmacenesInput | equiposCreateManyAlmacenesInput[]
    skipDuplicates?: boolean
  }

  export type sedesUpsertWithoutAlmacenesInput = {
    update: XOR<sedesUpdateWithoutAlmacenesInput, sedesUncheckedUpdateWithoutAlmacenesInput>
    create: XOR<sedesCreateWithoutAlmacenesInput, sedesUncheckedCreateWithoutAlmacenesInput>
    where?: sedesWhereInput
  }

  export type sedesUpdateToOneWithWhereWithoutAlmacenesInput = {
    where?: sedesWhereInput
    data: XOR<sedesUpdateWithoutAlmacenesInput, sedesUncheckedUpdateWithoutAlmacenesInput>
  }

  export type sedesUpdateWithoutAlmacenesInput = {
    id_sedes?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    localidad?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    codigo_sede?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    equipos?: equiposUpdateManyWithoutSedesNestedInput
    empresas?: empresasUpdateOneWithoutSedesNestedInput
  }

  export type sedesUncheckedUpdateWithoutAlmacenesInput = {
    id_sedes?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    localidad?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    codigo_sede?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    empresa_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    equipos?: equiposUncheckedUpdateManyWithoutSedesNestedInput
  }

  export type equiposUpsertWithWhereUniqueWithoutAlmacenesInput = {
    where: equiposWhereUniqueInput
    update: XOR<equiposUpdateWithoutAlmacenesInput, equiposUncheckedUpdateWithoutAlmacenesInput>
    create: XOR<equiposCreateWithoutAlmacenesInput, equiposUncheckedCreateWithoutAlmacenesInput>
  }

  export type equiposUpdateWithWhereUniqueWithoutAlmacenesInput = {
    where: equiposWhereUniqueInput
    data: XOR<equiposUpdateWithoutAlmacenesInput, equiposUncheckedUpdateWithoutAlmacenesInput>
  }

  export type equiposUpdateManyWithWhereWithoutAlmacenesInput = {
    where: equiposScalarWhereInput
    data: XOR<equiposUpdateManyMutationInput, equiposUncheckedUpdateManyWithoutAlmacenesInput>
  }

  export type equiposCreateWithoutTipos_de_equiposInput = {
    id_equipos?: string
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacenes?: almacenesCreateNestedOneWithoutEquiposInput
    empleados?: empleadosCreateNestedOneWithoutEquiposInput
    marcas?: marcasCreateNestedOneWithoutEquiposInput
    sedes?: sedesCreateNestedOneWithoutEquiposInput
  }

  export type equiposUncheckedCreateWithoutTipos_de_equiposInput = {
    id_equipos?: string
    marca_id?: bigint | number | null
    sede_id?: bigint | number | null
    empleado_id?: bigint | number | null
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacen_id?: bigint | number | null
  }

  export type equiposCreateOrConnectWithoutTipos_de_equiposInput = {
    where: equiposWhereUniqueInput
    create: XOR<equiposCreateWithoutTipos_de_equiposInput, equiposUncheckedCreateWithoutTipos_de_equiposInput>
  }

  export type equiposCreateManyTipos_de_equiposInputEnvelope = {
    data: equiposCreateManyTipos_de_equiposInput | equiposCreateManyTipos_de_equiposInput[]
    skipDuplicates?: boolean
  }

  export type equiposUpsertWithWhereUniqueWithoutTipos_de_equiposInput = {
    where: equiposWhereUniqueInput
    update: XOR<equiposUpdateWithoutTipos_de_equiposInput, equiposUncheckedUpdateWithoutTipos_de_equiposInput>
    create: XOR<equiposCreateWithoutTipos_de_equiposInput, equiposUncheckedCreateWithoutTipos_de_equiposInput>
  }

  export type equiposUpdateWithWhereUniqueWithoutTipos_de_equiposInput = {
    where: equiposWhereUniqueInput
    data: XOR<equiposUpdateWithoutTipos_de_equiposInput, equiposUncheckedUpdateWithoutTipos_de_equiposInput>
  }

  export type equiposUpdateManyWithWhereWithoutTipos_de_equiposInput = {
    where: equiposScalarWhereInput
    data: XOR<equiposUpdateManyMutationInput, equiposUncheckedUpdateManyWithoutTipos_de_equiposInput>
  }

  export type sedesCreateManyEmpresasInput = {
    id_sedes?: bigint | number
    nombre: string
    departamento: string
    localidad?: string | null
    activo?: boolean
    codigo_sede?: string | null
    direccion?: string | null
    fecha_creacion?: Date | string
    telefono?: string | null
  }

  export type sedesUpdateWithoutEmpresasInput = {
    id_sedes?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    localidad?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    codigo_sede?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    almacenes?: almacenesUpdateManyWithoutSedesNestedInput
    equipos?: equiposUpdateManyWithoutSedesNestedInput
  }

  export type sedesUncheckedUpdateWithoutEmpresasInput = {
    id_sedes?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    localidad?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    codigo_sede?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
    almacenes?: almacenesUncheckedUpdateManyWithoutSedesNestedInput
    equipos?: equiposUncheckedUpdateManyWithoutSedesNestedInput
  }

  export type sedesUncheckedUpdateManyWithoutEmpresasInput = {
    id_sedes?: BigIntFieldUpdateOperationsInput | bigint | number
    nombre?: StringFieldUpdateOperationsInput | string
    departamento?: StringFieldUpdateOperationsInput | string
    localidad?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    codigo_sede?: NullableStringFieldUpdateOperationsInput | string | null
    direccion?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    telefono?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type equiposCreateManyEmpleadosInput = {
    id_equipos?: string
    tipo_id?: bigint | number | null
    marca_id?: bigint | number | null
    sede_id?: bigint | number | null
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacen_id?: bigint | number | null
  }

  export type equiposUpdateWithoutEmpleadosInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacenes?: almacenesUpdateOneWithoutEquiposNestedInput
    marcas?: marcasUpdateOneWithoutEquiposNestedInput
    sedes?: sedesUpdateOneWithoutEquiposNestedInput
    tipos_de_equipos?: tipos_de_equiposUpdateOneWithoutEquiposNestedInput
  }

  export type equiposUncheckedUpdateWithoutEmpleadosInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    tipo_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    marca_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    sede_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacen_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
  }

  export type equiposUncheckedUpdateManyWithoutEmpleadosInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    tipo_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    marca_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    sede_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacen_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
  }

  export type equiposCreateManyMarcasInput = {
    id_equipos?: string
    tipo_id?: bigint | number | null
    sede_id?: bigint | number | null
    empleado_id?: bigint | number | null
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacen_id?: bigint | number | null
  }

  export type equiposUpdateWithoutMarcasInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacenes?: almacenesUpdateOneWithoutEquiposNestedInput
    empleados?: empleadosUpdateOneWithoutEquiposNestedInput
    sedes?: sedesUpdateOneWithoutEquiposNestedInput
    tipos_de_equipos?: tipos_de_equiposUpdateOneWithoutEquiposNestedInput
  }

  export type equiposUncheckedUpdateWithoutMarcasInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    tipo_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    sede_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    empleado_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacen_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
  }

  export type equiposUncheckedUpdateManyWithoutMarcasInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    tipo_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    sede_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    empleado_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacen_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
  }

  export type almacenesCreateManySedesInput = {
    id_almacen?: bigint | number
    departamento: string
    codigo_almacen?: string | null
    nombre: string
    descripcion?: string | null
    capacidad?: Decimal | DecimalJsLike | number | string | null
    unidad_medida?: string | null
    responsable?: string | null
    activo?: boolean
    fecha_creacion?: Date | string
  }

  export type equiposCreateManySedesInput = {
    id_equipos?: string
    tipo_id?: bigint | number | null
    marca_id?: bigint | number | null
    empleado_id?: bigint | number | null
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacen_id?: bigint | number | null
  }

  export type almacenesUpdateWithoutSedesInput = {
    id_almacen?: BigIntFieldUpdateOperationsInput | bigint | number
    departamento?: StringFieldUpdateOperationsInput | string
    codigo_almacen?: NullableStringFieldUpdateOperationsInput | string | null
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    capacidad?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    unidad_medida?: NullableStringFieldUpdateOperationsInput | string | null
    responsable?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    equipos?: equiposUpdateManyWithoutAlmacenesNestedInput
  }

  export type almacenesUncheckedUpdateWithoutSedesInput = {
    id_almacen?: BigIntFieldUpdateOperationsInput | bigint | number
    departamento?: StringFieldUpdateOperationsInput | string
    codigo_almacen?: NullableStringFieldUpdateOperationsInput | string | null
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    capacidad?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    unidad_medida?: NullableStringFieldUpdateOperationsInput | string | null
    responsable?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
    equipos?: equiposUncheckedUpdateManyWithoutAlmacenesNestedInput
  }

  export type almacenesUncheckedUpdateManyWithoutSedesInput = {
    id_almacen?: BigIntFieldUpdateOperationsInput | bigint | number
    departamento?: StringFieldUpdateOperationsInput | string
    codigo_almacen?: NullableStringFieldUpdateOperationsInput | string | null
    nombre?: StringFieldUpdateOperationsInput | string
    descripcion?: NullableStringFieldUpdateOperationsInput | string | null
    capacidad?: NullableDecimalFieldUpdateOperationsInput | Decimal | DecimalJsLike | number | string | null
    unidad_medida?: NullableStringFieldUpdateOperationsInput | string | null
    responsable?: NullableStringFieldUpdateOperationsInput | string | null
    activo?: BoolFieldUpdateOperationsInput | boolean
    fecha_creacion?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type equiposUpdateWithoutSedesInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacenes?: almacenesUpdateOneWithoutEquiposNestedInput
    empleados?: empleadosUpdateOneWithoutEquiposNestedInput
    marcas?: marcasUpdateOneWithoutEquiposNestedInput
    tipos_de_equipos?: tipos_de_equiposUpdateOneWithoutEquiposNestedInput
  }

  export type equiposUncheckedUpdateWithoutSedesInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    tipo_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    marca_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    empleado_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacen_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
  }

  export type equiposUncheckedUpdateManyWithoutSedesInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    tipo_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    marca_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    empleado_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacen_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
  }

  export type equiposCreateManyAlmacenesInput = {
    id_equipos?: string
    tipo_id?: bigint | number | null
    marca_id?: bigint | number | null
    sede_id?: bigint | number | null
    empleado_id?: bigint | number | null
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
  }

  export type equiposUpdateWithoutAlmacenesInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    empleados?: empleadosUpdateOneWithoutEquiposNestedInput
    marcas?: marcasUpdateOneWithoutEquiposNestedInput
    sedes?: sedesUpdateOneWithoutEquiposNestedInput
    tipos_de_equipos?: tipos_de_equiposUpdateOneWithoutEquiposNestedInput
  }

  export type equiposUncheckedUpdateWithoutAlmacenesInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    tipo_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    marca_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    sede_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    empleado_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type equiposUncheckedUpdateManyWithoutAlmacenesInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    tipo_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    marca_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    sede_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    empleado_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  }

  export type equiposCreateManyTipos_de_equiposInput = {
    id_equipos?: string
    marca_id?: bigint | number | null
    sede_id?: bigint | number | null
    empleado_id?: bigint | number | null
    modelo?: string | null
    serial: string
    numero_activo?: string | null
    hostname?: string | null
    ip_address?: string | null
    tipo_ip?: string | null
    estado?: string | null
    usuario_pc?: string | null
    procesador?: string | null
    ram?: string | null
    disco?: string | null
    sistema_operativo?: string | null
    observaciones?: string | null
    fecha_compra?: Date | string | null
    fecha_registro?: Date | string | null
    fecha_ultima_actualizacion?: Date | string | null
    almacen_id?: bigint | number | null
  }

  export type equiposUpdateWithoutTipos_de_equiposInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacenes?: almacenesUpdateOneWithoutEquiposNestedInput
    empleados?: empleadosUpdateOneWithoutEquiposNestedInput
    marcas?: marcasUpdateOneWithoutEquiposNestedInput
    sedes?: sedesUpdateOneWithoutEquiposNestedInput
  }

  export type equiposUncheckedUpdateWithoutTipos_de_equiposInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    marca_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    sede_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    empleado_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacen_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
  }

  export type equiposUncheckedUpdateManyWithoutTipos_de_equiposInput = {
    id_equipos?: StringFieldUpdateOperationsInput | string
    marca_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    sede_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    empleado_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
    modelo?: NullableStringFieldUpdateOperationsInput | string | null
    serial?: StringFieldUpdateOperationsInput | string
    numero_activo?: NullableStringFieldUpdateOperationsInput | string | null
    hostname?: NullableStringFieldUpdateOperationsInput | string | null
    ip_address?: NullableStringFieldUpdateOperationsInput | string | null
    tipo_ip?: NullableStringFieldUpdateOperationsInput | string | null
    estado?: NullableStringFieldUpdateOperationsInput | string | null
    usuario_pc?: NullableStringFieldUpdateOperationsInput | string | null
    procesador?: NullableStringFieldUpdateOperationsInput | string | null
    ram?: NullableStringFieldUpdateOperationsInput | string | null
    disco?: NullableStringFieldUpdateOperationsInput | string | null
    sistema_operativo?: NullableStringFieldUpdateOperationsInput | string | null
    observaciones?: NullableStringFieldUpdateOperationsInput | string | null
    fecha_compra?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_registro?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    fecha_ultima_actualizacion?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    almacen_id?: NullableBigIntFieldUpdateOperationsInput | bigint | number | null
  }



  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}