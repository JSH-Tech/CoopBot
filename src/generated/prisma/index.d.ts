/**
 * Client
 **/

import * as runtime from "./runtime/library.js";
import $Types = runtime.Types; // general types
import $Public = runtime.Types.Public;
import $Utils = runtime.Types.Utils;
import $Extensions = runtime.Types.Extensions;
import $Result = runtime.Types.Result;

export type PrismaPromise<T> = $Public.PrismaPromise<T>;

/**
 * Model Utilisateur
 *
 */
export type Utilisateur = $Result.DefaultSelection<Prisma.$UtilisateurPayload>;
/**
 * Model RepertoireFAQ
 *
 */
export type RepertoireFAQ =
  $Result.DefaultSelection<Prisma.$RepertoireFAQPayload>;
/**
 * Model Interaction
 *
 */
export type Interaction = $Result.DefaultSelection<Prisma.$InteractionPayload>;

/**
 * Enums
 */
export namespace $Enums {
  export const role: {
    etudiant: "etudiant";
    moderateur: "moderateur";
  };

  export type role = (typeof role)[keyof typeof role];

  export const type_reponse: {
    standard: "standard";
    redirection: "redirection";
    incertaine: "incertaine";
  };

  export type type_reponse = (typeof type_reponse)[keyof typeof type_reponse];
}

export type role = $Enums.role;

export const role: typeof $Enums.role;

export type type_reponse = $Enums.type_reponse;

export const type_reponse: typeof $Enums.type_reponse;

/**
 * ##  Prisma Client ʲˢ
 *
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Utilisateurs
 * const utilisateurs = await prisma.utilisateur.findMany()
 * ```
 *
 *
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = "log" extends keyof ClientOptions
    ? ClientOptions["log"] extends Array<Prisma.LogLevel | Prisma.LogDefinition>
      ? Prisma.GetEvents<ClientOptions["log"]>
      : never
    : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>["other"] };

  /**
   * ##  Prisma Client ʲˢ
   *
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Utilisateurs
   * const utilisateurs = await prisma.utilisateur.findMany()
   * ```
   *
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(
    optionsArg?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>,
  );
  $on<V extends U>(
    eventType: V,
    callback: (
      event: V extends "query" ? Prisma.QueryEvent : Prisma.LogEvent,
    ) => void,
  ): PrismaClient;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void;

  /**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(
    query: TemplateStringsArray | Prisma.Sql,
    ...values: any[]
  ): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(
    query: string,
    ...values: any[]
  ): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(
    query: TemplateStringsArray | Prisma.Sql,
    ...values: any[]
  ): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   *
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(
    query: string,
    ...values: any[]
  ): Prisma.PrismaPromise<T>;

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
  $transaction<P extends Prisma.PrismaPromise<any>[]>(
    arg: [...P],
    options?: { isolationLevel?: Prisma.TransactionIsolationLevel },
  ): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>;

  $transaction<R>(
    fn: (
      prisma: Omit<PrismaClient, runtime.ITXClientDenyList>,
    ) => $Utils.JsPromise<R>,
    options?: {
      maxWait?: number;
      timeout?: number;
      isolationLevel?: Prisma.TransactionIsolationLevel;
    },
  ): $Utils.JsPromise<R>;

  $extends: $Extensions.ExtendsHook<
    "extends",
    Prisma.TypeMapCb<ClientOptions>,
    ExtArgs,
    $Utils.Call<
      Prisma.TypeMapCb<ClientOptions>,
      {
        extArgs: ExtArgs;
      }
    >
  >;

  /**
   * `prisma.utilisateur`: Exposes CRUD operations for the **Utilisateur** model.
   * Example usage:
   * ```ts
   * // Fetch zero or more Utilisateurs
   * const utilisateurs = await prisma.utilisateur.findMany()
   * ```
   */
  get utilisateur(): Prisma.UtilisateurDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.repertoireFAQ`: Exposes CRUD operations for the **RepertoireFAQ** model.
   * Example usage:
   * ```ts
   * // Fetch zero or more RepertoireFAQS
   * const repertoireFAQS = await prisma.repertoireFAQ.findMany()
   * ```
   */
  get repertoireFAQ(): Prisma.RepertoireFAQDelegate<ExtArgs, ClientOptions>;

  /**
   * `prisma.interaction`: Exposes CRUD operations for the **Interaction** model.
   * Example usage:
   * ```ts
   * // Fetch zero or more Interactions
   * const interactions = await prisma.interaction.findMany()
   * ```
   */
  get interaction(): Prisma.InteractionDelegate<ExtArgs, ClientOptions>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF;

  export type PrismaPromise<T> = $Public.PrismaPromise<T>;

  /**
   * Validator
   */
  export import validator = runtime.Public.validator;

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError;
  export import PrismaClientValidationError = runtime.PrismaClientValidationError;

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag;
  export import empty = runtime.empty;
  export import join = runtime.join;
  export import raw = runtime.raw;
  export import Sql = runtime.Sql;

  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal;

  export type DecimalJsLike = runtime.DecimalJsLike;

  /**
   * Metrics
   */
  export type Metrics = runtime.Metrics;
  export type Metric<T> = runtime.Metric<T>;
  export type MetricHistogram = runtime.MetricHistogram;
  export type MetricHistogramBucket = runtime.MetricHistogramBucket;

  /**
   * Extensions
   */
  export import Extension = $Extensions.UserArgs;
  export import getExtensionContext = runtime.Extensions.getExtensionContext;
  export import Args = $Public.Args;
  export import Payload = $Public.Payload;
  export import Result = $Public.Result;
  export import Exact = $Public.Exact;

  /**
   * Prisma Client JS version: 6.8.2
   * Query Engine version: 2060c79ba17c6bb9f5823312b6f6b7f4a845738e
   */
  export type PrismaVersion = {
    client: string;
  };

  export const prismaVersion: PrismaVersion;

  /**
   * Utility Types
   */

  export import JsonObject = runtime.JsonObject;
  export import JsonArray = runtime.JsonArray;
  export import JsonValue = runtime.JsonValue;
  export import InputJsonObject = runtime.InputJsonObject;
  export import InputJsonArray = runtime.InputJsonArray;
  export import InputJsonValue = runtime.InputJsonValue;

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
      private DbNull: never;
      private constructor();
    }

    /**
     * Type of `Prisma.JsonNull`.
     *
     * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
     *
     * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
     */
    class JsonNull {
      private JsonNull: never;
      private constructor();
    }

    /**
     * Type of `Prisma.AnyNull`.
     *
     * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
     *
     * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
     */
    class AnyNull {
      private AnyNull: never;
      private constructor();
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull;

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull;

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   *
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull;

  type SelectAndInclude = {
    select: any;
    include: any;
  };

  type SelectAndOmit = {
    select: any;
    omit: any;
  };

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> =
    T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<
    T extends (...args: any) => $Utils.JsPromise<any>,
  > = PromiseType<ReturnType<T>>;

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
  };

  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K;
  }[keyof T];

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K;
  };

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>;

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
    [key in keyof T]: key extends keyof U ? T[key] : never;
  } & (T extends SelectAndInclude
    ? "Please either choose `select` or `include`."
    : T extends SelectAndOmit
      ? "Please either choose `select` or `omit`."
      : {});

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  } & K;

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> = T extends object
    ? U extends object
      ? (Without<T, U> & U) | (Without<U, T> & T)
      : U
    : T;

  /**
   * Is T a Record?
   */
  type IsObject<T extends any> =
    T extends Array<any>
      ? False
      : T extends Date
        ? False
        : T extends Uint8Array
          ? False
          : T extends BigInt
            ? False
            : T extends object
              ? True
              : False;

  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T;

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O>; // With K possibilities
    }[K];

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>;

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<
    __Either<O, K>
  >;

  type _Either<O extends object, K extends Key, strict extends Boolean> = {
    1: EitherStrict<O, K>;
    0: EitherLoose<O, K>;
  }[strict];

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1,
  > = O extends unknown ? _Either<O, K, strict> : never;

  export type Union = any;

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K];
  } & {};

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never;

  export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<
    Overwrite<
      U,
      {
        [K in keyof U]-?: At<U, K>;
      }
    >
  >;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O
    ? O[K]
    : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown
    ? AtStrict<O, K>
    : never;
  export type At<
    O extends object,
    K extends Key,
    strict extends Boolean = 1,
  > = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function
    ? A
    : {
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
      ?
          | (K extends keyof O ? { [P in K]: O[P] } & O : O)
          | ({ [P in keyof O as P extends K ? P : never]-?: O[P] } & O)
      : never
  >;

  type _Strict<U, _U = U> = U extends unknown
    ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>>
    : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False;

  // /**
  // 1
  // */
  export type True = 1;

  /**
  0
  */
  export type False = 0;

  export type Not<B extends Boolean> = {
    0: 1;
    1: 0;
  }[B];

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
      ? 1
      : 0;

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >;

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0;
      1: 1;
    };
    1: {
      0: 1;
      1: 1;
    };
  }[B1][B2];

  export type Keys<U extends Union> = U extends unknown ? keyof U : never;

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;

  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object
    ? {
        [P in keyof T]: P extends keyof O ? O[P] : never;
      }
    : never;

  type FieldPaths<
    T,
    U = Omit<T, "_avg" | "_sum" | "_count" | "_min" | "_max">,
  > = IsObject<T> extends True ? U : T;

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<"OR", K>, Extends<"AND", K>>,
      Extends<"NOT", K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<
            UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never
          >
        : never
      : {} extends FieldPaths<T[K]>
        ? never
        : K;
  }[keyof T];

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never;
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>;
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T;

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<
    T,
    K extends Enumerable<keyof T> | keyof T,
  > = Prisma__Pick<T, MaybeTupleToUnion<K>>;

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}`
    ? never
    : T;

  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>;

  type FieldRefInputType<Model, FieldType> = Model extends never
    ? never
    : FieldRef<Model, FieldType>;

  export const ModelName: {
    Utilisateur: "Utilisateur";
    RepertoireFAQ: "RepertoireFAQ";
    Interaction: "Interaction";
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName];

  export type Datasources = {
    db?: Datasource;
  };

  interface TypeMapCb<ClientOptions = {}>
    extends $Utils.Fn<
      { extArgs: $Extensions.InternalArgs },
      $Utils.Record<string, any>
    > {
    returns: Prisma.TypeMap<
      this["params"]["extArgs"],
      ClientOptions extends { omit: infer OmitOptions } ? OmitOptions : {}
    >;
  }

  export type TypeMap<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > = {
    globalOmitOptions: {
      omit: GlobalOmitOptions;
    };
    meta: {
      modelProps: "utilisateur" | "repertoireFAQ" | "interaction";
      txIsolationLevel: Prisma.TransactionIsolationLevel;
    };
    model: {
      Utilisateur: {
        payload: Prisma.$UtilisateurPayload<ExtArgs>;
        fields: Prisma.UtilisateurFieldRefs;
        operations: {
          findUnique: {
            args: Prisma.UtilisateurFindUniqueArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload> | null;
          };
          findUniqueOrThrow: {
            args: Prisma.UtilisateurFindUniqueOrThrowArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>;
          };
          findFirst: {
            args: Prisma.UtilisateurFindFirstArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload> | null;
          };
          findFirstOrThrow: {
            args: Prisma.UtilisateurFindFirstOrThrowArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>;
          };
          findMany: {
            args: Prisma.UtilisateurFindManyArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>[];
          };
          create: {
            args: Prisma.UtilisateurCreateArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>;
          };
          createMany: {
            args: Prisma.UtilisateurCreateManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          createManyAndReturn: {
            args: Prisma.UtilisateurCreateManyAndReturnArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>[];
          };
          delete: {
            args: Prisma.UtilisateurDeleteArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>;
          };
          update: {
            args: Prisma.UtilisateurUpdateArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>;
          };
          deleteMany: {
            args: Prisma.UtilisateurDeleteManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          updateMany: {
            args: Prisma.UtilisateurUpdateManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          updateManyAndReturn: {
            args: Prisma.UtilisateurUpdateManyAndReturnArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>[];
          };
          upsert: {
            args: Prisma.UtilisateurUpsertArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$UtilisateurPayload>;
          };
          aggregate: {
            args: Prisma.UtilisateurAggregateArgs<ExtArgs>;
            result: $Utils.Optional<AggregateUtilisateur>;
          };
          groupBy: {
            args: Prisma.UtilisateurGroupByArgs<ExtArgs>;
            result: $Utils.Optional<UtilisateurGroupByOutputType>[];
          };
          count: {
            args: Prisma.UtilisateurCountArgs<ExtArgs>;
            result:
              | $Utils.Optional<UtilisateurCountAggregateOutputType>
              | number;
          };
        };
      };
      RepertoireFAQ: {
        payload: Prisma.$RepertoireFAQPayload<ExtArgs>;
        fields: Prisma.RepertoireFAQFieldRefs;
        operations: {
          findUnique: {
            args: Prisma.RepertoireFAQFindUniqueArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$RepertoireFAQPayload> | null;
          };
          findUniqueOrThrow: {
            args: Prisma.RepertoireFAQFindUniqueOrThrowArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$RepertoireFAQPayload>;
          };
          findFirst: {
            args: Prisma.RepertoireFAQFindFirstArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$RepertoireFAQPayload> | null;
          };
          findFirstOrThrow: {
            args: Prisma.RepertoireFAQFindFirstOrThrowArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$RepertoireFAQPayload>;
          };
          findMany: {
            args: Prisma.RepertoireFAQFindManyArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$RepertoireFAQPayload>[];
          };
          create: {
            args: Prisma.RepertoireFAQCreateArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$RepertoireFAQPayload>;
          };
          createMany: {
            args: Prisma.RepertoireFAQCreateManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          createManyAndReturn: {
            args: Prisma.RepertoireFAQCreateManyAndReturnArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$RepertoireFAQPayload>[];
          };
          delete: {
            args: Prisma.RepertoireFAQDeleteArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$RepertoireFAQPayload>;
          };
          update: {
            args: Prisma.RepertoireFAQUpdateArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$RepertoireFAQPayload>;
          };
          deleteMany: {
            args: Prisma.RepertoireFAQDeleteManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          updateMany: {
            args: Prisma.RepertoireFAQUpdateManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          updateManyAndReturn: {
            args: Prisma.RepertoireFAQUpdateManyAndReturnArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$RepertoireFAQPayload>[];
          };
          upsert: {
            args: Prisma.RepertoireFAQUpsertArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$RepertoireFAQPayload>;
          };
          aggregate: {
            args: Prisma.RepertoireFAQAggregateArgs<ExtArgs>;
            result: $Utils.Optional<AggregateRepertoireFAQ>;
          };
          groupBy: {
            args: Prisma.RepertoireFAQGroupByArgs<ExtArgs>;
            result: $Utils.Optional<RepertoireFAQGroupByOutputType>[];
          };
          count: {
            args: Prisma.RepertoireFAQCountArgs<ExtArgs>;
            result:
              | $Utils.Optional<RepertoireFAQCountAggregateOutputType>
              | number;
          };
        };
      };
      Interaction: {
        payload: Prisma.$InteractionPayload<ExtArgs>;
        fields: Prisma.InteractionFieldRefs;
        operations: {
          findUnique: {
            args: Prisma.InteractionFindUniqueArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$InteractionPayload> | null;
          };
          findUniqueOrThrow: {
            args: Prisma.InteractionFindUniqueOrThrowArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$InteractionPayload>;
          };
          findFirst: {
            args: Prisma.InteractionFindFirstArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$InteractionPayload> | null;
          };
          findFirstOrThrow: {
            args: Prisma.InteractionFindFirstOrThrowArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$InteractionPayload>;
          };
          findMany: {
            args: Prisma.InteractionFindManyArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$InteractionPayload>[];
          };
          create: {
            args: Prisma.InteractionCreateArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$InteractionPayload>;
          };
          createMany: {
            args: Prisma.InteractionCreateManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          createManyAndReturn: {
            args: Prisma.InteractionCreateManyAndReturnArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$InteractionPayload>[];
          };
          delete: {
            args: Prisma.InteractionDeleteArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$InteractionPayload>;
          };
          update: {
            args: Prisma.InteractionUpdateArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$InteractionPayload>;
          };
          deleteMany: {
            args: Prisma.InteractionDeleteManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          updateMany: {
            args: Prisma.InteractionUpdateManyArgs<ExtArgs>;
            result: BatchPayload;
          };
          updateManyAndReturn: {
            args: Prisma.InteractionUpdateManyAndReturnArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$InteractionPayload>[];
          };
          upsert: {
            args: Prisma.InteractionUpsertArgs<ExtArgs>;
            result: $Utils.PayloadToResult<Prisma.$InteractionPayload>;
          };
          aggregate: {
            args: Prisma.InteractionAggregateArgs<ExtArgs>;
            result: $Utils.Optional<AggregateInteraction>;
          };
          groupBy: {
            args: Prisma.InteractionGroupByArgs<ExtArgs>;
            result: $Utils.Optional<InteractionGroupByOutputType>[];
          };
          count: {
            args: Prisma.InteractionCountArgs<ExtArgs>;
            result:
              | $Utils.Optional<InteractionCountAggregateOutputType>
              | number;
          };
        };
      };
    };
  } & {
    other: {
      payload: any;
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]];
          result: any;
        };
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]];
          result: any;
        };
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]];
          result: any;
        };
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]];
          result: any;
        };
      };
    };
  };
  export const defineExtension: $Extensions.ExtendsHook<
    "define",
    Prisma.TypeMapCb,
    $Extensions.DefaultArgs
  >;
  export type DefaultPrismaClient = PrismaClient;
  export type ErrorFormat = "pretty" | "colorless" | "minimal";
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources;
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string;
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat;
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     *
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[];
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number;
      timeout?: number;
      isolationLevel?: Prisma.TransactionIsolationLevel;
    };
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
    omit?: Prisma.GlobalOmitConfig;
  }
  export type GlobalOmitConfig = {
    utilisateur?: UtilisateurOmit;
    repertoireFAQ?: RepertoireFAQOmit;
    interaction?: InteractionOmit;
  };

  /* Types for Logging */
  export type LogLevel = "info" | "query" | "warn" | "error";
  export type LogDefinition = {
    level: LogLevel;
    emit: "stdout" | "event";
  };

  export type GetLogType<T extends LogLevel | LogDefinition> =
    T extends LogDefinition
      ? T["emit"] extends "event"
        ? T["level"]
        : never
      : never;
  export type GetEvents<T extends any> =
    T extends Array<LogLevel | LogDefinition>
      ?
          | GetLogType<T[0]>
          | GetLogType<T[1]>
          | GetLogType<T[2]>
          | GetLogType<T[3]>
      : never;

  export type QueryEvent = {
    timestamp: Date;
    query: string;
    params: string;
    duration: number;
    target: string;
  };

  export type LogEvent = {
    timestamp: Date;
    message: string;
    target: string;
  };
  /* End Types for Logging */

  export type PrismaAction =
    | "findUnique"
    | "findUniqueOrThrow"
    | "findMany"
    | "findFirst"
    | "findFirstOrThrow"
    | "create"
    | "createMany"
    | "createManyAndReturn"
    | "update"
    | "updateMany"
    | "updateManyAndReturn"
    | "upsert"
    | "delete"
    | "deleteMany"
    | "executeRaw"
    | "queryRaw"
    | "aggregate"
    | "count"
    | "runCommandRaw"
    | "findRaw"
    | "groupBy";

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName;
    action: PrismaAction;
    args: any;
    dataPath: string[];
    runInTransaction: boolean;
  };

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>;

  // tested in getLogLevel.test.ts
  export function getLogLevel(
    log: Array<LogLevel | LogDefinition>,
  ): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<
    Prisma.DefaultPrismaClient,
    runtime.ITXClientDenyList
  >;

  export type Datasource = {
    url?: string;
  };

  /**
   * Count Types
   */

  /**
   * Count Type UtilisateurCountOutputType
   */

  export type UtilisateurCountOutputType = {
    repertoireFAQ: number;
    interactions: number;
  };

  export type UtilisateurCountOutputTypeSelect<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    repertoireFAQ?: boolean | UtilisateurCountOutputTypeCountRepertoireFAQArgs;
    interactions?: boolean | UtilisateurCountOutputTypeCountInteractionsArgs;
  };

  // Custom InputTypes
  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeDefaultArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the UtilisateurCountOutputType
     */
    select?: UtilisateurCountOutputTypeSelect<ExtArgs> | null;
  };

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountRepertoireFAQArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    where?: RepertoireFAQWhereInput;
  };

  /**
   * UtilisateurCountOutputType without action
   */
  export type UtilisateurCountOutputTypeCountInteractionsArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    where?: InteractionWhereInput;
  };

  /**
   * Count Type RepertoireFAQCountOutputType
   */

  export type RepertoireFAQCountOutputType = {
    interactions: number;
  };

  export type RepertoireFAQCountOutputTypeSelect<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    interactions?: boolean | RepertoireFAQCountOutputTypeCountInteractionsArgs;
  };

  // Custom InputTypes
  /**
   * RepertoireFAQCountOutputType without action
   */
  export type RepertoireFAQCountOutputTypeDefaultArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQCountOutputType
     */
    select?: RepertoireFAQCountOutputTypeSelect<ExtArgs> | null;
  };

  /**
   * RepertoireFAQCountOutputType without action
   */
  export type RepertoireFAQCountOutputTypeCountInteractionsArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    where?: InteractionWhereInput;
  };

  /**
   * Models
   */

  /**
   * Model Utilisateur
   */

  export type AggregateUtilisateur = {
    _count: UtilisateurCountAggregateOutputType | null;
    _avg: UtilisateurAvgAggregateOutputType | null;
    _sum: UtilisateurSumAggregateOutputType | null;
    _min: UtilisateurMinAggregateOutputType | null;
    _max: UtilisateurMaxAggregateOutputType | null;
  };

  export type UtilisateurAvgAggregateOutputType = {
    id: number | null;
  };

  export type UtilisateurSumAggregateOutputType = {
    id: number | null;
  };

  export type UtilisateurMinAggregateOutputType = {
    id: number | null;
    nom: string | null;
    email: string | null;
    mot_de_passe: string | null;
    programme: string | null;
    session: string | null;
    date_derniere_connexion: Date | null;
    role: $Enums.role | null;
  };

  export type UtilisateurMaxAggregateOutputType = {
    id: number | null;
    nom: string | null;
    email: string | null;
    mot_de_passe: string | null;
    programme: string | null;
    session: string | null;
    date_derniere_connexion: Date | null;
    role: $Enums.role | null;
  };

  export type UtilisateurCountAggregateOutputType = {
    id: number;
    nom: number;
    email: number;
    mot_de_passe: number;
    programme: number;
    session: number;
    date_derniere_connexion: number;
    role: number;
    _all: number;
  };

  export type UtilisateurAvgAggregateInputType = {
    id?: true;
  };

  export type UtilisateurSumAggregateInputType = {
    id?: true;
  };

  export type UtilisateurMinAggregateInputType = {
    id?: true;
    nom?: true;
    email?: true;
    mot_de_passe?: true;
    programme?: true;
    session?: true;
    date_derniere_connexion?: true;
    role?: true;
  };

  export type UtilisateurMaxAggregateInputType = {
    id?: true;
    nom?: true;
    email?: true;
    mot_de_passe?: true;
    programme?: true;
    session?: true;
    date_derniere_connexion?: true;
    role?: true;
  };

  export type UtilisateurCountAggregateInputType = {
    id?: true;
    nom?: true;
    email?: true;
    mot_de_passe?: true;
    programme?: true;
    session?: true;
    date_derniere_connexion?: true;
    role?: true;
    _all?: true;
  };

  export type UtilisateurAggregateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Filter which Utilisateur to aggregate.
     */
    where?: UtilisateurWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?:
      | UtilisateurOrderByWithRelationInput
      | UtilisateurOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: UtilisateurWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Utilisateurs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Utilisateurs
     **/
    _count?: true | UtilisateurCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
     **/
    _avg?: UtilisateurAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
     **/
    _sum?: UtilisateurSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
     **/
    _min?: UtilisateurMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
     **/
    _max?: UtilisateurMaxAggregateInputType;
  };

  export type GetUtilisateurAggregateType<T extends UtilisateurAggregateArgs> =
    {
      [P in keyof T & keyof AggregateUtilisateur]: P extends "_count" | "count"
        ? T[P] extends true
          ? number
          : GetScalarType<T[P], AggregateUtilisateur[P]>
        : GetScalarType<T[P], AggregateUtilisateur[P]>;
    };

  export type UtilisateurGroupByArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    where?: UtilisateurWhereInput;
    orderBy?:
      | UtilisateurOrderByWithAggregationInput
      | UtilisateurOrderByWithAggregationInput[];
    by: UtilisateurScalarFieldEnum[] | UtilisateurScalarFieldEnum;
    having?: UtilisateurScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UtilisateurCountAggregateInputType | true;
    _avg?: UtilisateurAvgAggregateInputType;
    _sum?: UtilisateurSumAggregateInputType;
    _min?: UtilisateurMinAggregateInputType;
    _max?: UtilisateurMaxAggregateInputType;
  };

  export type UtilisateurGroupByOutputType = {
    id: number;
    nom: string;
    email: string;
    mot_de_passe: string | null;
    programme: string | null;
    session: string | null;
    date_derniere_connexion: Date | null;
    role: $Enums.role;
    _count: UtilisateurCountAggregateOutputType | null;
    _avg: UtilisateurAvgAggregateOutputType | null;
    _sum: UtilisateurSumAggregateOutputType | null;
    _min: UtilisateurMinAggregateOutputType | null;
    _max: UtilisateurMaxAggregateOutputType | null;
  };

  type GetUtilisateurGroupByPayload<T extends UtilisateurGroupByArgs> =
    Prisma.PrismaPromise<
      Array<
        PickEnumerable<UtilisateurGroupByOutputType, T["by"]> & {
          [P in keyof T &
            keyof UtilisateurGroupByOutputType]: P extends "_count"
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], UtilisateurGroupByOutputType[P]>
            : GetScalarType<T[P], UtilisateurGroupByOutputType[P]>;
        }
      >
    >;

  export type UtilisateurSelect<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      nom?: boolean;
      email?: boolean;
      mot_de_passe?: boolean;
      programme?: boolean;
      session?: boolean;
      date_derniere_connexion?: boolean;
      role?: boolean;
      repertoireFAQ?: boolean | Utilisateur$repertoireFAQArgs<ExtArgs>;
      interactions?: boolean | Utilisateur$interactionsArgs<ExtArgs>;
      _count?: boolean | UtilisateurCountOutputTypeDefaultArgs<ExtArgs>;
    },
    ExtArgs["result"]["utilisateur"]
  >;

  export type UtilisateurSelectCreateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      nom?: boolean;
      email?: boolean;
      mot_de_passe?: boolean;
      programme?: boolean;
      session?: boolean;
      date_derniere_connexion?: boolean;
      role?: boolean;
    },
    ExtArgs["result"]["utilisateur"]
  >;

  export type UtilisateurSelectUpdateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      nom?: boolean;
      email?: boolean;
      mot_de_passe?: boolean;
      programme?: boolean;
      session?: boolean;
      date_derniere_connexion?: boolean;
      role?: boolean;
    },
    ExtArgs["result"]["utilisateur"]
  >;

  export type UtilisateurSelectScalar = {
    id?: boolean;
    nom?: boolean;
    email?: boolean;
    mot_de_passe?: boolean;
    programme?: boolean;
    session?: boolean;
    date_derniere_connexion?: boolean;
    role?: boolean;
  };

  export type UtilisateurOmit<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetOmit<
    | "id"
    | "nom"
    | "email"
    | "mot_de_passe"
    | "programme"
    | "session"
    | "date_derniere_connexion"
    | "role",
    ExtArgs["result"]["utilisateur"]
  >;
  export type UtilisateurInclude<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    repertoireFAQ?: boolean | Utilisateur$repertoireFAQArgs<ExtArgs>;
    interactions?: boolean | Utilisateur$interactionsArgs<ExtArgs>;
    _count?: boolean | UtilisateurCountOutputTypeDefaultArgs<ExtArgs>;
  };
  export type UtilisateurIncludeCreateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {};
  export type UtilisateurIncludeUpdateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {};

  export type $UtilisateurPayload<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    name: "Utilisateur";
    objects: {
      repertoireFAQ: Prisma.$RepertoireFAQPayload<ExtArgs>[];
      interactions: Prisma.$InteractionPayload<ExtArgs>[];
    };
    scalars: $Extensions.GetPayloadResult<
      {
        id: number;
        nom: string;
        email: string;
        mot_de_passe: string | null;
        programme: string | null;
        session: string | null;
        date_derniere_connexion: Date | null;
        role: $Enums.role;
      },
      ExtArgs["result"]["utilisateur"]
    >;
    composites: {};
  };

  type UtilisateurGetPayload<
    S extends boolean | null | undefined | UtilisateurDefaultArgs,
  > = $Result.GetResult<Prisma.$UtilisateurPayload, S>;

  type UtilisateurCountArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = Omit<
    UtilisateurFindManyArgs,
    "select" | "include" | "distinct" | "omit"
  > & {
    select?: UtilisateurCountAggregateInputType | true;
  };

  export interface UtilisateurDelegate<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > {
    [K: symbol]: {
      types: Prisma.TypeMap<ExtArgs>["model"]["Utilisateur"];
      meta: { name: "Utilisateur" };
    };
    /**
     * Find zero or one Utilisateur that matches the filter.
     * @param {UtilisateurFindUniqueArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UtilisateurFindUniqueArgs>(
      args: SelectSubset<T, UtilisateurFindUniqueArgs<ExtArgs>>,
    ): Prisma__UtilisateurClient<
      $Result.GetResult<
        Prisma.$UtilisateurPayload<ExtArgs>,
        T,
        "findUnique",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find one Utilisateur that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UtilisateurFindUniqueOrThrowArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UtilisateurFindUniqueOrThrowArgs>(
      args: SelectSubset<T, UtilisateurFindUniqueOrThrowArgs<ExtArgs>>,
    ): Prisma__UtilisateurClient<
      $Result.GetResult<
        Prisma.$UtilisateurPayload<ExtArgs>,
        T,
        "findUniqueOrThrow",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find the first Utilisateur that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindFirstArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UtilisateurFindFirstArgs>(
      args?: SelectSubset<T, UtilisateurFindFirstArgs<ExtArgs>>,
    ): Prisma__UtilisateurClient<
      $Result.GetResult<
        Prisma.$UtilisateurPayload<ExtArgs>,
        T,
        "findFirst",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find the first Utilisateur that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindFirstOrThrowArgs} args - Arguments to find a Utilisateur
     * @example
     * // Get one Utilisateur
     * const utilisateur = await prisma.utilisateur.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UtilisateurFindFirstOrThrowArgs>(
      args?: SelectSubset<T, UtilisateurFindFirstOrThrowArgs<ExtArgs>>,
    ): Prisma__UtilisateurClient<
      $Result.GetResult<
        Prisma.$UtilisateurPayload<ExtArgs>,
        T,
        "findFirstOrThrow",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find zero or more Utilisateurs that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Utilisateurs
     * const utilisateurs = await prisma.utilisateur.findMany()
     *
     * // Get first 10 Utilisateurs
     * const utilisateurs = await prisma.utilisateur.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.findMany({ select: { id: true } })
     *
     */
    findMany<T extends UtilisateurFindManyArgs>(
      args?: SelectSubset<T, UtilisateurFindManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$UtilisateurPayload<ExtArgs>,
        T,
        "findMany",
        GlobalOmitOptions
      >
    >;

    /**
     * Create a Utilisateur.
     * @param {UtilisateurCreateArgs} args - Arguments to create a Utilisateur.
     * @example
     * // Create one Utilisateur
     * const Utilisateur = await prisma.utilisateur.create({
     *   data: {
     *     // ... data to create a Utilisateur
     *   }
     * })
     *
     */
    create<T extends UtilisateurCreateArgs>(
      args: SelectSubset<T, UtilisateurCreateArgs<ExtArgs>>,
    ): Prisma__UtilisateurClient<
      $Result.GetResult<
        Prisma.$UtilisateurPayload<ExtArgs>,
        T,
        "create",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Create many Utilisateurs.
     * @param {UtilisateurCreateManyArgs} args - Arguments to create many Utilisateurs.
     * @example
     * // Create many Utilisateurs
     * const utilisateur = await prisma.utilisateur.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends UtilisateurCreateManyArgs>(
      args?: SelectSubset<T, UtilisateurCreateManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Create many Utilisateurs and returns the data saved in the database.
     * @param {UtilisateurCreateManyAndReturnArgs} args - Arguments to create many Utilisateurs.
     * @example
     * // Create many Utilisateurs
     * const utilisateur = await prisma.utilisateur.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Utilisateurs and only return the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends UtilisateurCreateManyAndReturnArgs>(
      args?: SelectSubset<T, UtilisateurCreateManyAndReturnArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$UtilisateurPayload<ExtArgs>,
        T,
        "createManyAndReturn",
        GlobalOmitOptions
      >
    >;

    /**
     * Delete a Utilisateur.
     * @param {UtilisateurDeleteArgs} args - Arguments to delete one Utilisateur.
     * @example
     * // Delete one Utilisateur
     * const Utilisateur = await prisma.utilisateur.delete({
     *   where: {
     *     // ... filter to delete one Utilisateur
     *   }
     * })
     *
     */
    delete<T extends UtilisateurDeleteArgs>(
      args: SelectSubset<T, UtilisateurDeleteArgs<ExtArgs>>,
    ): Prisma__UtilisateurClient<
      $Result.GetResult<
        Prisma.$UtilisateurPayload<ExtArgs>,
        T,
        "delete",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Update one Utilisateur.
     * @param {UtilisateurUpdateArgs} args - Arguments to update one Utilisateur.
     * @example
     * // Update one Utilisateur
     * const utilisateur = await prisma.utilisateur.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends UtilisateurUpdateArgs>(
      args: SelectSubset<T, UtilisateurUpdateArgs<ExtArgs>>,
    ): Prisma__UtilisateurClient<
      $Result.GetResult<
        Prisma.$UtilisateurPayload<ExtArgs>,
        T,
        "update",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Delete zero or more Utilisateurs.
     * @param {UtilisateurDeleteManyArgs} args - Arguments to filter Utilisateurs to delete.
     * @example
     * // Delete a few Utilisateurs
     * const { count } = await prisma.utilisateur.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends UtilisateurDeleteManyArgs>(
      args?: SelectSubset<T, UtilisateurDeleteManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Update zero or more Utilisateurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Utilisateurs
     * const utilisateur = await prisma.utilisateur.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends UtilisateurUpdateManyArgs>(
      args: SelectSubset<T, UtilisateurUpdateManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Update zero or more Utilisateurs and returns the data updated in the database.
     * @param {UtilisateurUpdateManyAndReturnArgs} args - Arguments to update many Utilisateurs.
     * @example
     * // Update many Utilisateurs
     * const utilisateur = await prisma.utilisateur.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Utilisateurs and only return the `id`
     * const utilisateurWithIdOnly = await prisma.utilisateur.updateManyAndReturn({
     *   select: { id: true },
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
    updateManyAndReturn<T extends UtilisateurUpdateManyAndReturnArgs>(
      args: SelectSubset<T, UtilisateurUpdateManyAndReturnArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$UtilisateurPayload<ExtArgs>,
        T,
        "updateManyAndReturn",
        GlobalOmitOptions
      >
    >;

    /**
     * Create or update one Utilisateur.
     * @param {UtilisateurUpsertArgs} args - Arguments to update or create a Utilisateur.
     * @example
     * // Update or create a Utilisateur
     * const utilisateur = await prisma.utilisateur.upsert({
     *   create: {
     *     // ... data to create a Utilisateur
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Utilisateur we want to update
     *   }
     * })
     */
    upsert<T extends UtilisateurUpsertArgs>(
      args: SelectSubset<T, UtilisateurUpsertArgs<ExtArgs>>,
    ): Prisma__UtilisateurClient<
      $Result.GetResult<
        Prisma.$UtilisateurPayload<ExtArgs>,
        T,
        "upsert",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Count the number of Utilisateurs.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurCountArgs} args - Arguments to filter Utilisateurs to count.
     * @example
     * // Count the number of Utilisateurs
     * const count = await prisma.utilisateur.count({
     *   where: {
     *     // ... the filter for the Utilisateurs we want to count
     *   }
     * })
     **/
    count<T extends UtilisateurCountArgs>(
      args?: Subset<T, UtilisateurCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<"select", any>
        ? T["select"] extends true
          ? number
          : GetScalarType<T["select"], UtilisateurCountAggregateOutputType>
        : number
    >;

    /**
     * Allows you to perform aggregations operations on a Utilisateur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends UtilisateurAggregateArgs>(
      args: Subset<T, UtilisateurAggregateArgs>,
    ): Prisma.PrismaPromise<GetUtilisateurAggregateType<T>>;

    /**
     * Group by Utilisateur.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UtilisateurGroupByArgs} args - Group by arguments.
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
      T extends UtilisateurGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<"skip", Keys<T>>,
        Extends<"take", Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: UtilisateurGroupByArgs["orderBy"] }
        : { orderBy?: UtilisateurGroupByArgs["orderBy"] },
      OrderFields extends ExcludeUnderscoreKeys<
        Keys<MaybeTupleToUnion<T["orderBy"]>>
      >,
      ByFields extends MaybeTupleToUnion<T["by"]>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T["having"]>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T["by"] extends never[] ? True : False,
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
                      "Field ",
                      P,
                      ` in "having" needs to be provided in "by"`,
                    ];
            }[HavingFields]
          : "take" extends Keys<T>
            ? "orderBy" extends Keys<T>
              ? ByValid extends True
                ? {}
                : {
                    [P in OrderFields]: P extends ByFields
                      ? never
                      : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                  }[OrderFields]
              : 'Error: If you provide "take", you also need to provide "orderBy"'
            : "skip" extends Keys<T>
              ? "orderBy" extends Keys<T>
                ? ByValid extends True
                  ? {}
                  : {
                      [P in OrderFields]: P extends ByFields
                        ? never
                        : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                    }[OrderFields]
                : 'Error: If you provide "skip", you also need to provide "orderBy"'
              : ByValid extends True
                ? {}
                : {
                    [P in OrderFields]: P extends ByFields
                      ? never
                      : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                  }[OrderFields],
    >(
      args: SubsetIntersection<T, UtilisateurGroupByArgs, OrderByArg> &
        InputErrors,
    ): {} extends InputErrors
      ? GetUtilisateurGroupByPayload<T>
      : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Utilisateur model
     */
    readonly fields: UtilisateurFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Utilisateur.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__UtilisateurClient<
    T,
    Null = never,
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    repertoireFAQ<T extends Utilisateur$repertoireFAQArgs<ExtArgs> = {}>(
      args?: Subset<T, Utilisateur$repertoireFAQArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      | $Result.GetResult<
          Prisma.$RepertoireFAQPayload<ExtArgs>,
          T,
          "findMany",
          GlobalOmitOptions
        >
      | Null
    >;
    interactions<T extends Utilisateur$interactionsArgs<ExtArgs> = {}>(
      args?: Subset<T, Utilisateur$interactionsArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      | $Result.GetResult<
          Prisma.$InteractionPayload<ExtArgs>,
          T,
          "findMany",
          GlobalOmitOptions
        >
      | Null
    >;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(
      onfulfilled?:
        | ((value: T) => TResult1 | PromiseLike<TResult1>)
        | undefined
        | null,
      onrejected?:
        | ((reason: any) => TResult2 | PromiseLike<TResult2>)
        | undefined
        | null,
    ): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(
      onrejected?:
        | ((reason: any) => TResult | PromiseLike<TResult>)
        | undefined
        | null,
    ): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }

  /**
   * Fields of the Utilisateur model
   */
  interface UtilisateurFieldRefs {
    readonly id: FieldRef<"Utilisateur", "Int">;
    readonly nom: FieldRef<"Utilisateur", "String">;
    readonly email: FieldRef<"Utilisateur", "String">;
    readonly mot_de_passe: FieldRef<"Utilisateur", "String">;
    readonly programme: FieldRef<"Utilisateur", "String">;
    readonly session: FieldRef<"Utilisateur", "String">;
    readonly date_derniere_connexion: FieldRef<"Utilisateur", "DateTime">;
    readonly role: FieldRef<"Utilisateur", "role">;
  }

  // Custom InputTypes
  /**
   * Utilisateur findUnique
   */
  export type UtilisateurFindUniqueArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null;
    /**
     * Filter, which Utilisateur to fetch.
     */
    where: UtilisateurWhereUniqueInput;
  };

  /**
   * Utilisateur findUniqueOrThrow
   */
  export type UtilisateurFindUniqueOrThrowArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null;
    /**
     * Filter, which Utilisateur to fetch.
     */
    where: UtilisateurWhereUniqueInput;
  };

  /**
   * Utilisateur findFirst
   */
  export type UtilisateurFindFirstArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null;
    /**
     * Filter, which Utilisateur to fetch.
     */
    where?: UtilisateurWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?:
      | UtilisateurOrderByWithRelationInput
      | UtilisateurOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Utilisateurs.
     */
    cursor?: UtilisateurWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Utilisateurs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Utilisateurs.
     */
    distinct?: UtilisateurScalarFieldEnum | UtilisateurScalarFieldEnum[];
  };

  /**
   * Utilisateur findFirstOrThrow
   */
  export type UtilisateurFindFirstOrThrowArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null;
    /**
     * Filter, which Utilisateur to fetch.
     */
    where?: UtilisateurWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?:
      | UtilisateurOrderByWithRelationInput
      | UtilisateurOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Utilisateurs.
     */
    cursor?: UtilisateurWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Utilisateurs.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Utilisateurs.
     */
    distinct?: UtilisateurScalarFieldEnum | UtilisateurScalarFieldEnum[];
  };

  /**
   * Utilisateur findMany
   */
  export type UtilisateurFindManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null;
    /**
     * Filter, which Utilisateurs to fetch.
     */
    where?: UtilisateurWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Utilisateurs to fetch.
     */
    orderBy?:
      | UtilisateurOrderByWithRelationInput
      | UtilisateurOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Utilisateurs.
     */
    cursor?: UtilisateurWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Utilisateurs from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Utilisateurs.
     */
    skip?: number;
    distinct?: UtilisateurScalarFieldEnum | UtilisateurScalarFieldEnum[];
  };

  /**
   * Utilisateur create
   */
  export type UtilisateurCreateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null;
    /**
     * The data needed to create a Utilisateur.
     */
    data: XOR<UtilisateurCreateInput, UtilisateurUncheckedCreateInput>;
  };

  /**
   * Utilisateur createMany
   */
  export type UtilisateurCreateManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * The data used to create many Utilisateurs.
     */
    data: UtilisateurCreateManyInput | UtilisateurCreateManyInput[];
    skipDuplicates?: boolean;
  };

  /**
   * Utilisateur createManyAndReturn
   */
  export type UtilisateurCreateManyAndReturnArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null;
    /**
     * The data used to create many Utilisateurs.
     */
    data: UtilisateurCreateManyInput | UtilisateurCreateManyInput[];
    skipDuplicates?: boolean;
  };

  /**
   * Utilisateur update
   */
  export type UtilisateurUpdateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null;
    /**
     * The data needed to update a Utilisateur.
     */
    data: XOR<UtilisateurUpdateInput, UtilisateurUncheckedUpdateInput>;
    /**
     * Choose, which Utilisateur to update.
     */
    where: UtilisateurWhereUniqueInput;
  };

  /**
   * Utilisateur updateMany
   */
  export type UtilisateurUpdateManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * The data used to update Utilisateurs.
     */
    data: XOR<
      UtilisateurUpdateManyMutationInput,
      UtilisateurUncheckedUpdateManyInput
    >;
    /**
     * Filter which Utilisateurs to update
     */
    where?: UtilisateurWhereInput;
    /**
     * Limit how many Utilisateurs to update.
     */
    limit?: number;
  };

  /**
   * Utilisateur updateManyAndReturn
   */
  export type UtilisateurUpdateManyAndReturnArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null;
    /**
     * The data used to update Utilisateurs.
     */
    data: XOR<
      UtilisateurUpdateManyMutationInput,
      UtilisateurUncheckedUpdateManyInput
    >;
    /**
     * Filter which Utilisateurs to update
     */
    where?: UtilisateurWhereInput;
    /**
     * Limit how many Utilisateurs to update.
     */
    limit?: number;
  };

  /**
   * Utilisateur upsert
   */
  export type UtilisateurUpsertArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null;
    /**
     * The filter to search for the Utilisateur to update in case it exists.
     */
    where: UtilisateurWhereUniqueInput;
    /**
     * In case the Utilisateur found by the `where` argument doesn't exist, create a new Utilisateur with this data.
     */
    create: XOR<UtilisateurCreateInput, UtilisateurUncheckedCreateInput>;
    /**
     * In case the Utilisateur was found with the provided `where` argument, update it with this data.
     */
    update: XOR<UtilisateurUpdateInput, UtilisateurUncheckedUpdateInput>;
  };

  /**
   * Utilisateur delete
   */
  export type UtilisateurDeleteArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null;
    /**
     * Filter which Utilisateur to delete.
     */
    where: UtilisateurWhereUniqueInput;
  };

  /**
   * Utilisateur deleteMany
   */
  export type UtilisateurDeleteManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Filter which Utilisateurs to delete
     */
    where?: UtilisateurWhereInput;
    /**
     * Limit how many Utilisateurs to delete.
     */
    limit?: number;
  };

  /**
   * Utilisateur.repertoireFAQ
   */
  export type Utilisateur$repertoireFAQArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQInclude<ExtArgs> | null;
    where?: RepertoireFAQWhereInput;
    orderBy?:
      | RepertoireFAQOrderByWithRelationInput
      | RepertoireFAQOrderByWithRelationInput[];
    cursor?: RepertoireFAQWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: RepertoireFAQScalarFieldEnum | RepertoireFAQScalarFieldEnum[];
  };

  /**
   * Utilisateur.interactions
   */
  export type Utilisateur$interactionsArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionInclude<ExtArgs> | null;
    where?: InteractionWhereInput;
    orderBy?:
      | InteractionOrderByWithRelationInput
      | InteractionOrderByWithRelationInput[];
    cursor?: InteractionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: InteractionScalarFieldEnum | InteractionScalarFieldEnum[];
  };

  /**
   * Utilisateur without action
   */
  export type UtilisateurDefaultArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null;
  };

  /**
   * Model RepertoireFAQ
   */

  export type AggregateRepertoireFAQ = {
    _count: RepertoireFAQCountAggregateOutputType | null;
    _avg: RepertoireFAQAvgAggregateOutputType | null;
    _sum: RepertoireFAQSumAggregateOutputType | null;
    _min: RepertoireFAQMinAggregateOutputType | null;
    _max: RepertoireFAQMaxAggregateOutputType | null;
  };

  export type RepertoireFAQAvgAggregateOutputType = {
    id: number | null;
    moderateur_id: number | null;
  };

  export type RepertoireFAQSumAggregateOutputType = {
    id: number | null;
    moderateur_id: number | null;
  };

  export type RepertoireFAQMinAggregateOutputType = {
    id: number | null;
    question: string | null;
    reponse: string | null;
    categorie: string | null;
    moderateur_id: number | null;
    type_reponse: $Enums.type_reponse | null;
  };

  export type RepertoireFAQMaxAggregateOutputType = {
    id: number | null;
    question: string | null;
    reponse: string | null;
    categorie: string | null;
    moderateur_id: number | null;
    type_reponse: $Enums.type_reponse | null;
  };

  export type RepertoireFAQCountAggregateOutputType = {
    id: number;
    question: number;
    reponse: number;
    categorie: number;
    moderateur_id: number;
    type_reponse: number;
    _all: number;
  };

  export type RepertoireFAQAvgAggregateInputType = {
    id?: true;
    moderateur_id?: true;
  };

  export type RepertoireFAQSumAggregateInputType = {
    id?: true;
    moderateur_id?: true;
  };

  export type RepertoireFAQMinAggregateInputType = {
    id?: true;
    question?: true;
    reponse?: true;
    categorie?: true;
    moderateur_id?: true;
    type_reponse?: true;
  };

  export type RepertoireFAQMaxAggregateInputType = {
    id?: true;
    question?: true;
    reponse?: true;
    categorie?: true;
    moderateur_id?: true;
    type_reponse?: true;
  };

  export type RepertoireFAQCountAggregateInputType = {
    id?: true;
    question?: true;
    reponse?: true;
    categorie?: true;
    moderateur_id?: true;
    type_reponse?: true;
    _all?: true;
  };

  export type RepertoireFAQAggregateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Filter which RepertoireFAQ to aggregate.
     */
    where?: RepertoireFAQWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RepertoireFAQS to fetch.
     */
    orderBy?:
      | RepertoireFAQOrderByWithRelationInput
      | RepertoireFAQOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: RepertoireFAQWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RepertoireFAQS from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RepertoireFAQS.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned RepertoireFAQS
     **/
    _count?: true | RepertoireFAQCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
     **/
    _avg?: RepertoireFAQAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
     **/
    _sum?: RepertoireFAQSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
     **/
    _min?: RepertoireFAQMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
     **/
    _max?: RepertoireFAQMaxAggregateInputType;
  };

  export type GetRepertoireFAQAggregateType<
    T extends RepertoireFAQAggregateArgs,
  > = {
    [P in keyof T & keyof AggregateRepertoireFAQ]: P extends "_count" | "count"
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateRepertoireFAQ[P]>
      : GetScalarType<T[P], AggregateRepertoireFAQ[P]>;
  };

  export type RepertoireFAQGroupByArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    where?: RepertoireFAQWhereInput;
    orderBy?:
      | RepertoireFAQOrderByWithAggregationInput
      | RepertoireFAQOrderByWithAggregationInput[];
    by: RepertoireFAQScalarFieldEnum[] | RepertoireFAQScalarFieldEnum;
    having?: RepertoireFAQScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: RepertoireFAQCountAggregateInputType | true;
    _avg?: RepertoireFAQAvgAggregateInputType;
    _sum?: RepertoireFAQSumAggregateInputType;
    _min?: RepertoireFAQMinAggregateInputType;
    _max?: RepertoireFAQMaxAggregateInputType;
  };

  export type RepertoireFAQGroupByOutputType = {
    id: number;
    question: string;
    reponse: string;
    categorie: string;
    moderateur_id: number;
    type_reponse: $Enums.type_reponse;
    _count: RepertoireFAQCountAggregateOutputType | null;
    _avg: RepertoireFAQAvgAggregateOutputType | null;
    _sum: RepertoireFAQSumAggregateOutputType | null;
    _min: RepertoireFAQMinAggregateOutputType | null;
    _max: RepertoireFAQMaxAggregateOutputType | null;
  };

  type GetRepertoireFAQGroupByPayload<T extends RepertoireFAQGroupByArgs> =
    Prisma.PrismaPromise<
      Array<
        PickEnumerable<RepertoireFAQGroupByOutputType, T["by"]> & {
          [P in keyof T &
            keyof RepertoireFAQGroupByOutputType]: P extends "_count"
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], RepertoireFAQGroupByOutputType[P]>
            : GetScalarType<T[P], RepertoireFAQGroupByOutputType[P]>;
        }
      >
    >;

  export type RepertoireFAQSelect<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      question?: boolean;
      reponse?: boolean;
      categorie?: boolean;
      moderateur_id?: boolean;
      type_reponse?: boolean;
      modificateur?: boolean | UtilisateurDefaultArgs<ExtArgs>;
      interactions?: boolean | RepertoireFAQ$interactionsArgs<ExtArgs>;
      _count?: boolean | RepertoireFAQCountOutputTypeDefaultArgs<ExtArgs>;
    },
    ExtArgs["result"]["repertoireFAQ"]
  >;

  export type RepertoireFAQSelectCreateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      question?: boolean;
      reponse?: boolean;
      categorie?: boolean;
      moderateur_id?: boolean;
      type_reponse?: boolean;
      modificateur?: boolean | UtilisateurDefaultArgs<ExtArgs>;
    },
    ExtArgs["result"]["repertoireFAQ"]
  >;

  export type RepertoireFAQSelectUpdateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      question?: boolean;
      reponse?: boolean;
      categorie?: boolean;
      moderateur_id?: boolean;
      type_reponse?: boolean;
      modificateur?: boolean | UtilisateurDefaultArgs<ExtArgs>;
    },
    ExtArgs["result"]["repertoireFAQ"]
  >;

  export type RepertoireFAQSelectScalar = {
    id?: boolean;
    question?: boolean;
    reponse?: boolean;
    categorie?: boolean;
    moderateur_id?: boolean;
    type_reponse?: boolean;
  };

  export type RepertoireFAQOmit<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetOmit<
    | "id"
    | "question"
    | "reponse"
    | "categorie"
    | "moderateur_id"
    | "type_reponse",
    ExtArgs["result"]["repertoireFAQ"]
  >;
  export type RepertoireFAQInclude<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    modificateur?: boolean | UtilisateurDefaultArgs<ExtArgs>;
    interactions?: boolean | RepertoireFAQ$interactionsArgs<ExtArgs>;
    _count?: boolean | RepertoireFAQCountOutputTypeDefaultArgs<ExtArgs>;
  };
  export type RepertoireFAQIncludeCreateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    modificateur?: boolean | UtilisateurDefaultArgs<ExtArgs>;
  };
  export type RepertoireFAQIncludeUpdateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    modificateur?: boolean | UtilisateurDefaultArgs<ExtArgs>;
  };

  export type $RepertoireFAQPayload<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    name: "RepertoireFAQ";
    objects: {
      modificateur: Prisma.$UtilisateurPayload<ExtArgs>;
      interactions: Prisma.$InteractionPayload<ExtArgs>[];
    };
    scalars: $Extensions.GetPayloadResult<
      {
        id: number;
        question: string;
        reponse: string;
        categorie: string;
        moderateur_id: number;
        type_reponse: $Enums.type_reponse;
      },
      ExtArgs["result"]["repertoireFAQ"]
    >;
    composites: {};
  };

  type RepertoireFAQGetPayload<
    S extends boolean | null | undefined | RepertoireFAQDefaultArgs,
  > = $Result.GetResult<Prisma.$RepertoireFAQPayload, S>;

  type RepertoireFAQCountArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = Omit<
    RepertoireFAQFindManyArgs,
    "select" | "include" | "distinct" | "omit"
  > & {
    select?: RepertoireFAQCountAggregateInputType | true;
  };

  export interface RepertoireFAQDelegate<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > {
    [K: symbol]: {
      types: Prisma.TypeMap<ExtArgs>["model"]["RepertoireFAQ"];
      meta: { name: "RepertoireFAQ" };
    };
    /**
     * Find zero or one RepertoireFAQ that matches the filter.
     * @param {RepertoireFAQFindUniqueArgs} args - Arguments to find a RepertoireFAQ
     * @example
     * // Get one RepertoireFAQ
     * const repertoireFAQ = await prisma.repertoireFAQ.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends RepertoireFAQFindUniqueArgs>(
      args: SelectSubset<T, RepertoireFAQFindUniqueArgs<ExtArgs>>,
    ): Prisma__RepertoireFAQClient<
      $Result.GetResult<
        Prisma.$RepertoireFAQPayload<ExtArgs>,
        T,
        "findUnique",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find one RepertoireFAQ that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {RepertoireFAQFindUniqueOrThrowArgs} args - Arguments to find a RepertoireFAQ
     * @example
     * // Get one RepertoireFAQ
     * const repertoireFAQ = await prisma.repertoireFAQ.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends RepertoireFAQFindUniqueOrThrowArgs>(
      args: SelectSubset<T, RepertoireFAQFindUniqueOrThrowArgs<ExtArgs>>,
    ): Prisma__RepertoireFAQClient<
      $Result.GetResult<
        Prisma.$RepertoireFAQPayload<ExtArgs>,
        T,
        "findUniqueOrThrow",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find the first RepertoireFAQ that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepertoireFAQFindFirstArgs} args - Arguments to find a RepertoireFAQ
     * @example
     * // Get one RepertoireFAQ
     * const repertoireFAQ = await prisma.repertoireFAQ.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends RepertoireFAQFindFirstArgs>(
      args?: SelectSubset<T, RepertoireFAQFindFirstArgs<ExtArgs>>,
    ): Prisma__RepertoireFAQClient<
      $Result.GetResult<
        Prisma.$RepertoireFAQPayload<ExtArgs>,
        T,
        "findFirst",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find the first RepertoireFAQ that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepertoireFAQFindFirstOrThrowArgs} args - Arguments to find a RepertoireFAQ
     * @example
     * // Get one RepertoireFAQ
     * const repertoireFAQ = await prisma.repertoireFAQ.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends RepertoireFAQFindFirstOrThrowArgs>(
      args?: SelectSubset<T, RepertoireFAQFindFirstOrThrowArgs<ExtArgs>>,
    ): Prisma__RepertoireFAQClient<
      $Result.GetResult<
        Prisma.$RepertoireFAQPayload<ExtArgs>,
        T,
        "findFirstOrThrow",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find zero or more RepertoireFAQS that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepertoireFAQFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all RepertoireFAQS
     * const repertoireFAQS = await prisma.repertoireFAQ.findMany()
     *
     * // Get first 10 RepertoireFAQS
     * const repertoireFAQS = await prisma.repertoireFAQ.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const repertoireFAQWithIdOnly = await prisma.repertoireFAQ.findMany({ select: { id: true } })
     *
     */
    findMany<T extends RepertoireFAQFindManyArgs>(
      args?: SelectSubset<T, RepertoireFAQFindManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$RepertoireFAQPayload<ExtArgs>,
        T,
        "findMany",
        GlobalOmitOptions
      >
    >;

    /**
     * Create a RepertoireFAQ.
     * @param {RepertoireFAQCreateArgs} args - Arguments to create a RepertoireFAQ.
     * @example
     * // Create one RepertoireFAQ
     * const RepertoireFAQ = await prisma.repertoireFAQ.create({
     *   data: {
     *     // ... data to create a RepertoireFAQ
     *   }
     * })
     *
     */
    create<T extends RepertoireFAQCreateArgs>(
      args: SelectSubset<T, RepertoireFAQCreateArgs<ExtArgs>>,
    ): Prisma__RepertoireFAQClient<
      $Result.GetResult<
        Prisma.$RepertoireFAQPayload<ExtArgs>,
        T,
        "create",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Create many RepertoireFAQS.
     * @param {RepertoireFAQCreateManyArgs} args - Arguments to create many RepertoireFAQS.
     * @example
     * // Create many RepertoireFAQS
     * const repertoireFAQ = await prisma.repertoireFAQ.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends RepertoireFAQCreateManyArgs>(
      args?: SelectSubset<T, RepertoireFAQCreateManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Create many RepertoireFAQS and returns the data saved in the database.
     * @param {RepertoireFAQCreateManyAndReturnArgs} args - Arguments to create many RepertoireFAQS.
     * @example
     * // Create many RepertoireFAQS
     * const repertoireFAQ = await prisma.repertoireFAQ.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many RepertoireFAQS and only return the `id`
     * const repertoireFAQWithIdOnly = await prisma.repertoireFAQ.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends RepertoireFAQCreateManyAndReturnArgs>(
      args?: SelectSubset<T, RepertoireFAQCreateManyAndReturnArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$RepertoireFAQPayload<ExtArgs>,
        T,
        "createManyAndReturn",
        GlobalOmitOptions
      >
    >;

    /**
     * Delete a RepertoireFAQ.
     * @param {RepertoireFAQDeleteArgs} args - Arguments to delete one RepertoireFAQ.
     * @example
     * // Delete one RepertoireFAQ
     * const RepertoireFAQ = await prisma.repertoireFAQ.delete({
     *   where: {
     *     // ... filter to delete one RepertoireFAQ
     *   }
     * })
     *
     */
    delete<T extends RepertoireFAQDeleteArgs>(
      args: SelectSubset<T, RepertoireFAQDeleteArgs<ExtArgs>>,
    ): Prisma__RepertoireFAQClient<
      $Result.GetResult<
        Prisma.$RepertoireFAQPayload<ExtArgs>,
        T,
        "delete",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Update one RepertoireFAQ.
     * @param {RepertoireFAQUpdateArgs} args - Arguments to update one RepertoireFAQ.
     * @example
     * // Update one RepertoireFAQ
     * const repertoireFAQ = await prisma.repertoireFAQ.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends RepertoireFAQUpdateArgs>(
      args: SelectSubset<T, RepertoireFAQUpdateArgs<ExtArgs>>,
    ): Prisma__RepertoireFAQClient<
      $Result.GetResult<
        Prisma.$RepertoireFAQPayload<ExtArgs>,
        T,
        "update",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Delete zero or more RepertoireFAQS.
     * @param {RepertoireFAQDeleteManyArgs} args - Arguments to filter RepertoireFAQS to delete.
     * @example
     * // Delete a few RepertoireFAQS
     * const { count } = await prisma.repertoireFAQ.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends RepertoireFAQDeleteManyArgs>(
      args?: SelectSubset<T, RepertoireFAQDeleteManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Update zero or more RepertoireFAQS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepertoireFAQUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many RepertoireFAQS
     * const repertoireFAQ = await prisma.repertoireFAQ.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends RepertoireFAQUpdateManyArgs>(
      args: SelectSubset<T, RepertoireFAQUpdateManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Update zero or more RepertoireFAQS and returns the data updated in the database.
     * @param {RepertoireFAQUpdateManyAndReturnArgs} args - Arguments to update many RepertoireFAQS.
     * @example
     * // Update many RepertoireFAQS
     * const repertoireFAQ = await prisma.repertoireFAQ.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more RepertoireFAQS and only return the `id`
     * const repertoireFAQWithIdOnly = await prisma.repertoireFAQ.updateManyAndReturn({
     *   select: { id: true },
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
    updateManyAndReturn<T extends RepertoireFAQUpdateManyAndReturnArgs>(
      args: SelectSubset<T, RepertoireFAQUpdateManyAndReturnArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$RepertoireFAQPayload<ExtArgs>,
        T,
        "updateManyAndReturn",
        GlobalOmitOptions
      >
    >;

    /**
     * Create or update one RepertoireFAQ.
     * @param {RepertoireFAQUpsertArgs} args - Arguments to update or create a RepertoireFAQ.
     * @example
     * // Update or create a RepertoireFAQ
     * const repertoireFAQ = await prisma.repertoireFAQ.upsert({
     *   create: {
     *     // ... data to create a RepertoireFAQ
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the RepertoireFAQ we want to update
     *   }
     * })
     */
    upsert<T extends RepertoireFAQUpsertArgs>(
      args: SelectSubset<T, RepertoireFAQUpsertArgs<ExtArgs>>,
    ): Prisma__RepertoireFAQClient<
      $Result.GetResult<
        Prisma.$RepertoireFAQPayload<ExtArgs>,
        T,
        "upsert",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Count the number of RepertoireFAQS.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepertoireFAQCountArgs} args - Arguments to filter RepertoireFAQS to count.
     * @example
     * // Count the number of RepertoireFAQS
     * const count = await prisma.repertoireFAQ.count({
     *   where: {
     *     // ... the filter for the RepertoireFAQS we want to count
     *   }
     * })
     **/
    count<T extends RepertoireFAQCountArgs>(
      args?: Subset<T, RepertoireFAQCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<"select", any>
        ? T["select"] extends true
          ? number
          : GetScalarType<T["select"], RepertoireFAQCountAggregateOutputType>
        : number
    >;

    /**
     * Allows you to perform aggregations operations on a RepertoireFAQ.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepertoireFAQAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends RepertoireFAQAggregateArgs>(
      args: Subset<T, RepertoireFAQAggregateArgs>,
    ): Prisma.PrismaPromise<GetRepertoireFAQAggregateType<T>>;

    /**
     * Group by RepertoireFAQ.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {RepertoireFAQGroupByArgs} args - Group by arguments.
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
      T extends RepertoireFAQGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<"skip", Keys<T>>,
        Extends<"take", Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: RepertoireFAQGroupByArgs["orderBy"] }
        : { orderBy?: RepertoireFAQGroupByArgs["orderBy"] },
      OrderFields extends ExcludeUnderscoreKeys<
        Keys<MaybeTupleToUnion<T["orderBy"]>>
      >,
      ByFields extends MaybeTupleToUnion<T["by"]>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T["having"]>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T["by"] extends never[] ? True : False,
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
                      "Field ",
                      P,
                      ` in "having" needs to be provided in "by"`,
                    ];
            }[HavingFields]
          : "take" extends Keys<T>
            ? "orderBy" extends Keys<T>
              ? ByValid extends True
                ? {}
                : {
                    [P in OrderFields]: P extends ByFields
                      ? never
                      : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                  }[OrderFields]
              : 'Error: If you provide "take", you also need to provide "orderBy"'
            : "skip" extends Keys<T>
              ? "orderBy" extends Keys<T>
                ? ByValid extends True
                  ? {}
                  : {
                      [P in OrderFields]: P extends ByFields
                        ? never
                        : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                    }[OrderFields]
                : 'Error: If you provide "skip", you also need to provide "orderBy"'
              : ByValid extends True
                ? {}
                : {
                    [P in OrderFields]: P extends ByFields
                      ? never
                      : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                  }[OrderFields],
    >(
      args: SubsetIntersection<T, RepertoireFAQGroupByArgs, OrderByArg> &
        InputErrors,
    ): {} extends InputErrors
      ? GetRepertoireFAQGroupByPayload<T>
      : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the RepertoireFAQ model
     */
    readonly fields: RepertoireFAQFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for RepertoireFAQ.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__RepertoireFAQClient<
    T,
    Null = never,
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    modificateur<T extends UtilisateurDefaultArgs<ExtArgs> = {}>(
      args?: Subset<T, UtilisateurDefaultArgs<ExtArgs>>,
    ): Prisma__UtilisateurClient<
      | $Result.GetResult<
          Prisma.$UtilisateurPayload<ExtArgs>,
          T,
          "findUniqueOrThrow",
          GlobalOmitOptions
        >
      | Null,
      Null,
      ExtArgs,
      GlobalOmitOptions
    >;
    interactions<T extends RepertoireFAQ$interactionsArgs<ExtArgs> = {}>(
      args?: Subset<T, RepertoireFAQ$interactionsArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      | $Result.GetResult<
          Prisma.$InteractionPayload<ExtArgs>,
          T,
          "findMany",
          GlobalOmitOptions
        >
      | Null
    >;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(
      onfulfilled?:
        | ((value: T) => TResult1 | PromiseLike<TResult1>)
        | undefined
        | null,
      onrejected?:
        | ((reason: any) => TResult2 | PromiseLike<TResult2>)
        | undefined
        | null,
    ): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(
      onrejected?:
        | ((reason: any) => TResult | PromiseLike<TResult>)
        | undefined
        | null,
    ): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }

  /**
   * Fields of the RepertoireFAQ model
   */
  interface RepertoireFAQFieldRefs {
    readonly id: FieldRef<"RepertoireFAQ", "Int">;
    readonly question: FieldRef<"RepertoireFAQ", "String">;
    readonly reponse: FieldRef<"RepertoireFAQ", "String">;
    readonly categorie: FieldRef<"RepertoireFAQ", "String">;
    readonly moderateur_id: FieldRef<"RepertoireFAQ", "Int">;
    readonly type_reponse: FieldRef<"RepertoireFAQ", "type_reponse">;
  }

  // Custom InputTypes
  /**
   * RepertoireFAQ findUnique
   */
  export type RepertoireFAQFindUniqueArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQInclude<ExtArgs> | null;
    /**
     * Filter, which RepertoireFAQ to fetch.
     */
    where: RepertoireFAQWhereUniqueInput;
  };

  /**
   * RepertoireFAQ findUniqueOrThrow
   */
  export type RepertoireFAQFindUniqueOrThrowArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQInclude<ExtArgs> | null;
    /**
     * Filter, which RepertoireFAQ to fetch.
     */
    where: RepertoireFAQWhereUniqueInput;
  };

  /**
   * RepertoireFAQ findFirst
   */
  export type RepertoireFAQFindFirstArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQInclude<ExtArgs> | null;
    /**
     * Filter, which RepertoireFAQ to fetch.
     */
    where?: RepertoireFAQWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RepertoireFAQS to fetch.
     */
    orderBy?:
      | RepertoireFAQOrderByWithRelationInput
      | RepertoireFAQOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for RepertoireFAQS.
     */
    cursor?: RepertoireFAQWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RepertoireFAQS from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RepertoireFAQS.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RepertoireFAQS.
     */
    distinct?: RepertoireFAQScalarFieldEnum | RepertoireFAQScalarFieldEnum[];
  };

  /**
   * RepertoireFAQ findFirstOrThrow
   */
  export type RepertoireFAQFindFirstOrThrowArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQInclude<ExtArgs> | null;
    /**
     * Filter, which RepertoireFAQ to fetch.
     */
    where?: RepertoireFAQWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RepertoireFAQS to fetch.
     */
    orderBy?:
      | RepertoireFAQOrderByWithRelationInput
      | RepertoireFAQOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for RepertoireFAQS.
     */
    cursor?: RepertoireFAQWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RepertoireFAQS from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RepertoireFAQS.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of RepertoireFAQS.
     */
    distinct?: RepertoireFAQScalarFieldEnum | RepertoireFAQScalarFieldEnum[];
  };

  /**
   * RepertoireFAQ findMany
   */
  export type RepertoireFAQFindManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQInclude<ExtArgs> | null;
    /**
     * Filter, which RepertoireFAQS to fetch.
     */
    where?: RepertoireFAQWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of RepertoireFAQS to fetch.
     */
    orderBy?:
      | RepertoireFAQOrderByWithRelationInput
      | RepertoireFAQOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing RepertoireFAQS.
     */
    cursor?: RepertoireFAQWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` RepertoireFAQS from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` RepertoireFAQS.
     */
    skip?: number;
    distinct?: RepertoireFAQScalarFieldEnum | RepertoireFAQScalarFieldEnum[];
  };

  /**
   * RepertoireFAQ create
   */
  export type RepertoireFAQCreateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQInclude<ExtArgs> | null;
    /**
     * The data needed to create a RepertoireFAQ.
     */
    data: XOR<RepertoireFAQCreateInput, RepertoireFAQUncheckedCreateInput>;
  };

  /**
   * RepertoireFAQ createMany
   */
  export type RepertoireFAQCreateManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * The data used to create many RepertoireFAQS.
     */
    data: RepertoireFAQCreateManyInput | RepertoireFAQCreateManyInput[];
    skipDuplicates?: boolean;
  };

  /**
   * RepertoireFAQ createManyAndReturn
   */
  export type RepertoireFAQCreateManyAndReturnArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * The data used to create many RepertoireFAQS.
     */
    data: RepertoireFAQCreateManyInput | RepertoireFAQCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQIncludeCreateManyAndReturn<ExtArgs> | null;
  };

  /**
   * RepertoireFAQ update
   */
  export type RepertoireFAQUpdateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQInclude<ExtArgs> | null;
    /**
     * The data needed to update a RepertoireFAQ.
     */
    data: XOR<RepertoireFAQUpdateInput, RepertoireFAQUncheckedUpdateInput>;
    /**
     * Choose, which RepertoireFAQ to update.
     */
    where: RepertoireFAQWhereUniqueInput;
  };

  /**
   * RepertoireFAQ updateMany
   */
  export type RepertoireFAQUpdateManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * The data used to update RepertoireFAQS.
     */
    data: XOR<
      RepertoireFAQUpdateManyMutationInput,
      RepertoireFAQUncheckedUpdateManyInput
    >;
    /**
     * Filter which RepertoireFAQS to update
     */
    where?: RepertoireFAQWhereInput;
    /**
     * Limit how many RepertoireFAQS to update.
     */
    limit?: number;
  };

  /**
   * RepertoireFAQ updateManyAndReturn
   */
  export type RepertoireFAQUpdateManyAndReturnArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * The data used to update RepertoireFAQS.
     */
    data: XOR<
      RepertoireFAQUpdateManyMutationInput,
      RepertoireFAQUncheckedUpdateManyInput
    >;
    /**
     * Filter which RepertoireFAQS to update
     */
    where?: RepertoireFAQWhereInput;
    /**
     * Limit how many RepertoireFAQS to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQIncludeUpdateManyAndReturn<ExtArgs> | null;
  };

  /**
   * RepertoireFAQ upsert
   */
  export type RepertoireFAQUpsertArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQInclude<ExtArgs> | null;
    /**
     * The filter to search for the RepertoireFAQ to update in case it exists.
     */
    where: RepertoireFAQWhereUniqueInput;
    /**
     * In case the RepertoireFAQ found by the `where` argument doesn't exist, create a new RepertoireFAQ with this data.
     */
    create: XOR<RepertoireFAQCreateInput, RepertoireFAQUncheckedCreateInput>;
    /**
     * In case the RepertoireFAQ was found with the provided `where` argument, update it with this data.
     */
    update: XOR<RepertoireFAQUpdateInput, RepertoireFAQUncheckedUpdateInput>;
  };

  /**
   * RepertoireFAQ delete
   */
  export type RepertoireFAQDeleteArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQInclude<ExtArgs> | null;
    /**
     * Filter which RepertoireFAQ to delete.
     */
    where: RepertoireFAQWhereUniqueInput;
  };

  /**
   * RepertoireFAQ deleteMany
   */
  export type RepertoireFAQDeleteManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Filter which RepertoireFAQS to delete
     */
    where?: RepertoireFAQWhereInput;
    /**
     * Limit how many RepertoireFAQS to delete.
     */
    limit?: number;
  };

  /**
   * RepertoireFAQ.interactions
   */
  export type RepertoireFAQ$interactionsArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionInclude<ExtArgs> | null;
    where?: InteractionWhereInput;
    orderBy?:
      | InteractionOrderByWithRelationInput
      | InteractionOrderByWithRelationInput[];
    cursor?: InteractionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: InteractionScalarFieldEnum | InteractionScalarFieldEnum[];
  };

  /**
   * RepertoireFAQ without action
   */
  export type RepertoireFAQDefaultArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQInclude<ExtArgs> | null;
  };

  /**
   * Model Interaction
   */

  export type AggregateInteraction = {
    _count: InteractionCountAggregateOutputType | null;
    _avg: InteractionAvgAggregateOutputType | null;
    _sum: InteractionSumAggregateOutputType | null;
    _min: InteractionMinAggregateOutputType | null;
    _max: InteractionMaxAggregateOutputType | null;
  };

  export type InteractionAvgAggregateOutputType = {
    id: number | null;
    utilisateur_id: number | null;
    faq_id: number | null;
  };

  export type InteractionSumAggregateOutputType = {
    id: number | null;
    utilisateur_id: number | null;
    faq_id: number | null;
  };

  export type InteractionMinAggregateOutputType = {
    id: number | null;
    utilisateur_id: number | null;
    faq_id: number | null;
    question_posee: string | null;
    reponse_envoyee: string | null;
    heure_date: Date | null;
  };

  export type InteractionMaxAggregateOutputType = {
    id: number | null;
    utilisateur_id: number | null;
    faq_id: number | null;
    question_posee: string | null;
    reponse_envoyee: string | null;
    heure_date: Date | null;
  };

  export type InteractionCountAggregateOutputType = {
    id: number;
    utilisateur_id: number;
    faq_id: number;
    question_posee: number;
    reponse_envoyee: number;
    heure_date: number;
    _all: number;
  };

  export type InteractionAvgAggregateInputType = {
    id?: true;
    utilisateur_id?: true;
    faq_id?: true;
  };

  export type InteractionSumAggregateInputType = {
    id?: true;
    utilisateur_id?: true;
    faq_id?: true;
  };

  export type InteractionMinAggregateInputType = {
    id?: true;
    utilisateur_id?: true;
    faq_id?: true;
    question_posee?: true;
    reponse_envoyee?: true;
    heure_date?: true;
  };

  export type InteractionMaxAggregateInputType = {
    id?: true;
    utilisateur_id?: true;
    faq_id?: true;
    question_posee?: true;
    reponse_envoyee?: true;
    heure_date?: true;
  };

  export type InteractionCountAggregateInputType = {
    id?: true;
    utilisateur_id?: true;
    faq_id?: true;
    question_posee?: true;
    reponse_envoyee?: true;
    heure_date?: true;
    _all?: true;
  };

  export type InteractionAggregateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Filter which Interaction to aggregate.
     */
    where?: InteractionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Interactions to fetch.
     */
    orderBy?:
      | InteractionOrderByWithRelationInput
      | InteractionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: InteractionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Interactions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Interactions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Interactions
     **/
    _count?: true | InteractionCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
     **/
    _avg?: InteractionAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
     **/
    _sum?: InteractionSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
     **/
    _min?: InteractionMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
     **/
    _max?: InteractionMaxAggregateInputType;
  };

  export type GetInteractionAggregateType<T extends InteractionAggregateArgs> =
    {
      [P in keyof T & keyof AggregateInteraction]: P extends "_count" | "count"
        ? T[P] extends true
          ? number
          : GetScalarType<T[P], AggregateInteraction[P]>
        : GetScalarType<T[P], AggregateInteraction[P]>;
    };

  export type InteractionGroupByArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    where?: InteractionWhereInput;
    orderBy?:
      | InteractionOrderByWithAggregationInput
      | InteractionOrderByWithAggregationInput[];
    by: InteractionScalarFieldEnum[] | InteractionScalarFieldEnum;
    having?: InteractionScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: InteractionCountAggregateInputType | true;
    _avg?: InteractionAvgAggregateInputType;
    _sum?: InteractionSumAggregateInputType;
    _min?: InteractionMinAggregateInputType;
    _max?: InteractionMaxAggregateInputType;
  };

  export type InteractionGroupByOutputType = {
    id: number;
    utilisateur_id: number | null;
    faq_id: number | null;
    question_posee: string;
    reponse_envoyee: string;
    heure_date: Date;
    _count: InteractionCountAggregateOutputType | null;
    _avg: InteractionAvgAggregateOutputType | null;
    _sum: InteractionSumAggregateOutputType | null;
    _min: InteractionMinAggregateOutputType | null;
    _max: InteractionMaxAggregateOutputType | null;
  };

  type GetInteractionGroupByPayload<T extends InteractionGroupByArgs> =
    Prisma.PrismaPromise<
      Array<
        PickEnumerable<InteractionGroupByOutputType, T["by"]> & {
          [P in keyof T &
            keyof InteractionGroupByOutputType]: P extends "_count"
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], InteractionGroupByOutputType[P]>
            : GetScalarType<T[P], InteractionGroupByOutputType[P]>;
        }
      >
    >;

  export type InteractionSelect<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      utilisateur_id?: boolean;
      faq_id?: boolean;
      question_posee?: boolean;
      reponse_envoyee?: boolean;
      heure_date?: boolean;
      utilisateur?: boolean | Interaction$utilisateurArgs<ExtArgs>;
      faq?: boolean | Interaction$faqArgs<ExtArgs>;
    },
    ExtArgs["result"]["interaction"]
  >;

  export type InteractionSelectCreateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      utilisateur_id?: boolean;
      faq_id?: boolean;
      question_posee?: boolean;
      reponse_envoyee?: boolean;
      heure_date?: boolean;
      utilisateur?: boolean | Interaction$utilisateurArgs<ExtArgs>;
      faq?: boolean | Interaction$faqArgs<ExtArgs>;
    },
    ExtArgs["result"]["interaction"]
  >;

  export type InteractionSelectUpdateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetSelect<
    {
      id?: boolean;
      utilisateur_id?: boolean;
      faq_id?: boolean;
      question_posee?: boolean;
      reponse_envoyee?: boolean;
      heure_date?: boolean;
      utilisateur?: boolean | Interaction$utilisateurArgs<ExtArgs>;
      faq?: boolean | Interaction$faqArgs<ExtArgs>;
    },
    ExtArgs["result"]["interaction"]
  >;

  export type InteractionSelectScalar = {
    id?: boolean;
    utilisateur_id?: boolean;
    faq_id?: boolean;
    question_posee?: boolean;
    reponse_envoyee?: boolean;
    heure_date?: boolean;
  };

  export type InteractionOmit<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = $Extensions.GetOmit<
    | "id"
    | "utilisateur_id"
    | "faq_id"
    | "question_posee"
    | "reponse_envoyee"
    | "heure_date",
    ExtArgs["result"]["interaction"]
  >;
  export type InteractionInclude<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    utilisateur?: boolean | Interaction$utilisateurArgs<ExtArgs>;
    faq?: boolean | Interaction$faqArgs<ExtArgs>;
  };
  export type InteractionIncludeCreateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    utilisateur?: boolean | Interaction$utilisateurArgs<ExtArgs>;
    faq?: boolean | Interaction$faqArgs<ExtArgs>;
  };
  export type InteractionIncludeUpdateManyAndReturn<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    utilisateur?: boolean | Interaction$utilisateurArgs<ExtArgs>;
    faq?: boolean | Interaction$faqArgs<ExtArgs>;
  };

  export type $InteractionPayload<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    name: "Interaction";
    objects: {
      utilisateur: Prisma.$UtilisateurPayload<ExtArgs> | null;
      faq: Prisma.$RepertoireFAQPayload<ExtArgs> | null;
    };
    scalars: $Extensions.GetPayloadResult<
      {
        id: number;
        utilisateur_id: number | null;
        faq_id: number | null;
        question_posee: string;
        reponse_envoyee: string;
        heure_date: Date;
      },
      ExtArgs["result"]["interaction"]
    >;
    composites: {};
  };

  type InteractionGetPayload<
    S extends boolean | null | undefined | InteractionDefaultArgs,
  > = $Result.GetResult<Prisma.$InteractionPayload, S>;

  type InteractionCountArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = Omit<
    InteractionFindManyArgs,
    "select" | "include" | "distinct" | "omit"
  > & {
    select?: InteractionCountAggregateInputType | true;
  };

  export interface InteractionDelegate<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > {
    [K: symbol]: {
      types: Prisma.TypeMap<ExtArgs>["model"]["Interaction"];
      meta: { name: "Interaction" };
    };
    /**
     * Find zero or one Interaction that matches the filter.
     * @param {InteractionFindUniqueArgs} args - Arguments to find a Interaction
     * @example
     * // Get one Interaction
     * const interaction = await prisma.interaction.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends InteractionFindUniqueArgs>(
      args: SelectSubset<T, InteractionFindUniqueArgs<ExtArgs>>,
    ): Prisma__InteractionClient<
      $Result.GetResult<
        Prisma.$InteractionPayload<ExtArgs>,
        T,
        "findUnique",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find one Interaction that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {InteractionFindUniqueOrThrowArgs} args - Arguments to find a Interaction
     * @example
     * // Get one Interaction
     * const interaction = await prisma.interaction.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends InteractionFindUniqueOrThrowArgs>(
      args: SelectSubset<T, InteractionFindUniqueOrThrowArgs<ExtArgs>>,
    ): Prisma__InteractionClient<
      $Result.GetResult<
        Prisma.$InteractionPayload<ExtArgs>,
        T,
        "findUniqueOrThrow",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find the first Interaction that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InteractionFindFirstArgs} args - Arguments to find a Interaction
     * @example
     * // Get one Interaction
     * const interaction = await prisma.interaction.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends InteractionFindFirstArgs>(
      args?: SelectSubset<T, InteractionFindFirstArgs<ExtArgs>>,
    ): Prisma__InteractionClient<
      $Result.GetResult<
        Prisma.$InteractionPayload<ExtArgs>,
        T,
        "findFirst",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find the first Interaction that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InteractionFindFirstOrThrowArgs} args - Arguments to find a Interaction
     * @example
     * // Get one Interaction
     * const interaction = await prisma.interaction.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends InteractionFindFirstOrThrowArgs>(
      args?: SelectSubset<T, InteractionFindFirstOrThrowArgs<ExtArgs>>,
    ): Prisma__InteractionClient<
      $Result.GetResult<
        Prisma.$InteractionPayload<ExtArgs>,
        T,
        "findFirstOrThrow",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Find zero or more Interactions that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InteractionFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Interactions
     * const interactions = await prisma.interaction.findMany()
     *
     * // Get first 10 Interactions
     * const interactions = await prisma.interaction.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const interactionWithIdOnly = await prisma.interaction.findMany({ select: { id: true } })
     *
     */
    findMany<T extends InteractionFindManyArgs>(
      args?: SelectSubset<T, InteractionFindManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$InteractionPayload<ExtArgs>,
        T,
        "findMany",
        GlobalOmitOptions
      >
    >;

    /**
     * Create a Interaction.
     * @param {InteractionCreateArgs} args - Arguments to create a Interaction.
     * @example
     * // Create one Interaction
     * const Interaction = await prisma.interaction.create({
     *   data: {
     *     // ... data to create a Interaction
     *   }
     * })
     *
     */
    create<T extends InteractionCreateArgs>(
      args: SelectSubset<T, InteractionCreateArgs<ExtArgs>>,
    ): Prisma__InteractionClient<
      $Result.GetResult<
        Prisma.$InteractionPayload<ExtArgs>,
        T,
        "create",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Create many Interactions.
     * @param {InteractionCreateManyArgs} args - Arguments to create many Interactions.
     * @example
     * // Create many Interactions
     * const interaction = await prisma.interaction.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends InteractionCreateManyArgs>(
      args?: SelectSubset<T, InteractionCreateManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Create many Interactions and returns the data saved in the database.
     * @param {InteractionCreateManyAndReturnArgs} args - Arguments to create many Interactions.
     * @example
     * // Create many Interactions
     * const interaction = await prisma.interaction.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Interactions and only return the `id`
     * const interactionWithIdOnly = await prisma.interaction.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends InteractionCreateManyAndReturnArgs>(
      args?: SelectSubset<T, InteractionCreateManyAndReturnArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$InteractionPayload<ExtArgs>,
        T,
        "createManyAndReturn",
        GlobalOmitOptions
      >
    >;

    /**
     * Delete a Interaction.
     * @param {InteractionDeleteArgs} args - Arguments to delete one Interaction.
     * @example
     * // Delete one Interaction
     * const Interaction = await prisma.interaction.delete({
     *   where: {
     *     // ... filter to delete one Interaction
     *   }
     * })
     *
     */
    delete<T extends InteractionDeleteArgs>(
      args: SelectSubset<T, InteractionDeleteArgs<ExtArgs>>,
    ): Prisma__InteractionClient<
      $Result.GetResult<
        Prisma.$InteractionPayload<ExtArgs>,
        T,
        "delete",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Update one Interaction.
     * @param {InteractionUpdateArgs} args - Arguments to update one Interaction.
     * @example
     * // Update one Interaction
     * const interaction = await prisma.interaction.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends InteractionUpdateArgs>(
      args: SelectSubset<T, InteractionUpdateArgs<ExtArgs>>,
    ): Prisma__InteractionClient<
      $Result.GetResult<
        Prisma.$InteractionPayload<ExtArgs>,
        T,
        "update",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Delete zero or more Interactions.
     * @param {InteractionDeleteManyArgs} args - Arguments to filter Interactions to delete.
     * @example
     * // Delete a few Interactions
     * const { count } = await prisma.interaction.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends InteractionDeleteManyArgs>(
      args?: SelectSubset<T, InteractionDeleteManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Update zero or more Interactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InteractionUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Interactions
     * const interaction = await prisma.interaction.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends InteractionUpdateManyArgs>(
      args: SelectSubset<T, InteractionUpdateManyArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<BatchPayload>;

    /**
     * Update zero or more Interactions and returns the data updated in the database.
     * @param {InteractionUpdateManyAndReturnArgs} args - Arguments to update many Interactions.
     * @example
     * // Update many Interactions
     * const interaction = await prisma.interaction.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Interactions and only return the `id`
     * const interactionWithIdOnly = await prisma.interaction.updateManyAndReturn({
     *   select: { id: true },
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
    updateManyAndReturn<T extends InteractionUpdateManyAndReturnArgs>(
      args: SelectSubset<T, InteractionUpdateManyAndReturnArgs<ExtArgs>>,
    ): Prisma.PrismaPromise<
      $Result.GetResult<
        Prisma.$InteractionPayload<ExtArgs>,
        T,
        "updateManyAndReturn",
        GlobalOmitOptions
      >
    >;

    /**
     * Create or update one Interaction.
     * @param {InteractionUpsertArgs} args - Arguments to update or create a Interaction.
     * @example
     * // Update or create a Interaction
     * const interaction = await prisma.interaction.upsert({
     *   create: {
     *     // ... data to create a Interaction
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Interaction we want to update
     *   }
     * })
     */
    upsert<T extends InteractionUpsertArgs>(
      args: SelectSubset<T, InteractionUpsertArgs<ExtArgs>>,
    ): Prisma__InteractionClient<
      $Result.GetResult<
        Prisma.$InteractionPayload<ExtArgs>,
        T,
        "upsert",
        GlobalOmitOptions
      >,
      never,
      ExtArgs,
      GlobalOmitOptions
    >;

    /**
     * Count the number of Interactions.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InteractionCountArgs} args - Arguments to filter Interactions to count.
     * @example
     * // Count the number of Interactions
     * const count = await prisma.interaction.count({
     *   where: {
     *     // ... the filter for the Interactions we want to count
     *   }
     * })
     **/
    count<T extends InteractionCountArgs>(
      args?: Subset<T, InteractionCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<"select", any>
        ? T["select"] extends true
          ? number
          : GetScalarType<T["select"], InteractionCountAggregateOutputType>
        : number
    >;

    /**
     * Allows you to perform aggregations operations on a Interaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InteractionAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends InteractionAggregateArgs>(
      args: Subset<T, InteractionAggregateArgs>,
    ): Prisma.PrismaPromise<GetInteractionAggregateType<T>>;

    /**
     * Group by Interaction.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {InteractionGroupByArgs} args - Group by arguments.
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
      T extends InteractionGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<"skip", Keys<T>>,
        Extends<"take", Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: InteractionGroupByArgs["orderBy"] }
        : { orderBy?: InteractionGroupByArgs["orderBy"] },
      OrderFields extends ExcludeUnderscoreKeys<
        Keys<MaybeTupleToUnion<T["orderBy"]>>
      >,
      ByFields extends MaybeTupleToUnion<T["by"]>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T["having"]>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T["by"] extends never[] ? True : False,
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
                      "Field ",
                      P,
                      ` in "having" needs to be provided in "by"`,
                    ];
            }[HavingFields]
          : "take" extends Keys<T>
            ? "orderBy" extends Keys<T>
              ? ByValid extends True
                ? {}
                : {
                    [P in OrderFields]: P extends ByFields
                      ? never
                      : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                  }[OrderFields]
              : 'Error: If you provide "take", you also need to provide "orderBy"'
            : "skip" extends Keys<T>
              ? "orderBy" extends Keys<T>
                ? ByValid extends True
                  ? {}
                  : {
                      [P in OrderFields]: P extends ByFields
                        ? never
                        : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                    }[OrderFields]
                : 'Error: If you provide "skip", you also need to provide "orderBy"'
              : ByValid extends True
                ? {}
                : {
                    [P in OrderFields]: P extends ByFields
                      ? never
                      : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
                  }[OrderFields],
    >(
      args: SubsetIntersection<T, InteractionGroupByArgs, OrderByArg> &
        InputErrors,
    ): {} extends InputErrors
      ? GetInteractionGroupByPayload<T>
      : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Interaction model
     */
    readonly fields: InteractionFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Interaction.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__InteractionClient<
    T,
    Null = never,
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
    GlobalOmitOptions = {},
  > extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    utilisateur<T extends Interaction$utilisateurArgs<ExtArgs> = {}>(
      args?: Subset<T, Interaction$utilisateurArgs<ExtArgs>>,
    ): Prisma__UtilisateurClient<
      $Result.GetResult<
        Prisma.$UtilisateurPayload<ExtArgs>,
        T,
        "findUniqueOrThrow",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;
    faq<T extends Interaction$faqArgs<ExtArgs> = {}>(
      args?: Subset<T, Interaction$faqArgs<ExtArgs>>,
    ): Prisma__RepertoireFAQClient<
      $Result.GetResult<
        Prisma.$RepertoireFAQPayload<ExtArgs>,
        T,
        "findUniqueOrThrow",
        GlobalOmitOptions
      > | null,
      null,
      ExtArgs,
      GlobalOmitOptions
    >;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(
      onfulfilled?:
        | ((value: T) => TResult1 | PromiseLike<TResult1>)
        | undefined
        | null,
      onrejected?:
        | ((reason: any) => TResult2 | PromiseLike<TResult2>)
        | undefined
        | null,
    ): $Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(
      onrejected?:
        | ((reason: any) => TResult | PromiseLike<TResult>)
        | undefined
        | null,
    ): $Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>;
  }

  /**
   * Fields of the Interaction model
   */
  interface InteractionFieldRefs {
    readonly id: FieldRef<"Interaction", "Int">;
    readonly utilisateur_id: FieldRef<"Interaction", "Int">;
    readonly faq_id: FieldRef<"Interaction", "Int">;
    readonly question_posee: FieldRef<"Interaction", "String">;
    readonly reponse_envoyee: FieldRef<"Interaction", "String">;
    readonly heure_date: FieldRef<"Interaction", "DateTime">;
  }

  // Custom InputTypes
  /**
   * Interaction findUnique
   */
  export type InteractionFindUniqueArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionInclude<ExtArgs> | null;
    /**
     * Filter, which Interaction to fetch.
     */
    where: InteractionWhereUniqueInput;
  };

  /**
   * Interaction findUniqueOrThrow
   */
  export type InteractionFindUniqueOrThrowArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionInclude<ExtArgs> | null;
    /**
     * Filter, which Interaction to fetch.
     */
    where: InteractionWhereUniqueInput;
  };

  /**
   * Interaction findFirst
   */
  export type InteractionFindFirstArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionInclude<ExtArgs> | null;
    /**
     * Filter, which Interaction to fetch.
     */
    where?: InteractionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Interactions to fetch.
     */
    orderBy?:
      | InteractionOrderByWithRelationInput
      | InteractionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Interactions.
     */
    cursor?: InteractionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Interactions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Interactions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Interactions.
     */
    distinct?: InteractionScalarFieldEnum | InteractionScalarFieldEnum[];
  };

  /**
   * Interaction findFirstOrThrow
   */
  export type InteractionFindFirstOrThrowArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionInclude<ExtArgs> | null;
    /**
     * Filter, which Interaction to fetch.
     */
    where?: InteractionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Interactions to fetch.
     */
    orderBy?:
      | InteractionOrderByWithRelationInput
      | InteractionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Interactions.
     */
    cursor?: InteractionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Interactions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Interactions.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Interactions.
     */
    distinct?: InteractionScalarFieldEnum | InteractionScalarFieldEnum[];
  };

  /**
   * Interaction findMany
   */
  export type InteractionFindManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionInclude<ExtArgs> | null;
    /**
     * Filter, which Interactions to fetch.
     */
    where?: InteractionWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Interactions to fetch.
     */
    orderBy?:
      | InteractionOrderByWithRelationInput
      | InteractionOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Interactions.
     */
    cursor?: InteractionWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Interactions from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Interactions.
     */
    skip?: number;
    distinct?: InteractionScalarFieldEnum | InteractionScalarFieldEnum[];
  };

  /**
   * Interaction create
   */
  export type InteractionCreateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionInclude<ExtArgs> | null;
    /**
     * The data needed to create a Interaction.
     */
    data: XOR<InteractionCreateInput, InteractionUncheckedCreateInput>;
  };

  /**
   * Interaction createMany
   */
  export type InteractionCreateManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * The data used to create many Interactions.
     */
    data: InteractionCreateManyInput | InteractionCreateManyInput[];
    skipDuplicates?: boolean;
  };

  /**
   * Interaction createManyAndReturn
   */
  export type InteractionCreateManyAndReturnArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * The data used to create many Interactions.
     */
    data: InteractionCreateManyInput | InteractionCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionIncludeCreateManyAndReturn<ExtArgs> | null;
  };

  /**
   * Interaction update
   */
  export type InteractionUpdateArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionInclude<ExtArgs> | null;
    /**
     * The data needed to update a Interaction.
     */
    data: XOR<InteractionUpdateInput, InteractionUncheckedUpdateInput>;
    /**
     * Choose, which Interaction to update.
     */
    where: InteractionWhereUniqueInput;
  };

  /**
   * Interaction updateMany
   */
  export type InteractionUpdateManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * The data used to update Interactions.
     */
    data: XOR<
      InteractionUpdateManyMutationInput,
      InteractionUncheckedUpdateManyInput
    >;
    /**
     * Filter which Interactions to update
     */
    where?: InteractionWhereInput;
    /**
     * Limit how many Interactions to update.
     */
    limit?: number;
  };

  /**
   * Interaction updateManyAndReturn
   */
  export type InteractionUpdateManyAndReturnArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * The data used to update Interactions.
     */
    data: XOR<
      InteractionUpdateManyMutationInput,
      InteractionUncheckedUpdateManyInput
    >;
    /**
     * Filter which Interactions to update
     */
    where?: InteractionWhereInput;
    /**
     * Limit how many Interactions to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionIncludeUpdateManyAndReturn<ExtArgs> | null;
  };

  /**
   * Interaction upsert
   */
  export type InteractionUpsertArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionInclude<ExtArgs> | null;
    /**
     * The filter to search for the Interaction to update in case it exists.
     */
    where: InteractionWhereUniqueInput;
    /**
     * In case the Interaction found by the `where` argument doesn't exist, create a new Interaction with this data.
     */
    create: XOR<InteractionCreateInput, InteractionUncheckedCreateInput>;
    /**
     * In case the Interaction was found with the provided `where` argument, update it with this data.
     */
    update: XOR<InteractionUpdateInput, InteractionUncheckedUpdateInput>;
  };

  /**
   * Interaction delete
   */
  export type InteractionDeleteArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionInclude<ExtArgs> | null;
    /**
     * Filter which Interaction to delete.
     */
    where: InteractionWhereUniqueInput;
  };

  /**
   * Interaction deleteMany
   */
  export type InteractionDeleteManyArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Filter which Interactions to delete
     */
    where?: InteractionWhereInput;
    /**
     * Limit how many Interactions to delete.
     */
    limit?: number;
  };

  /**
   * Interaction.utilisateur
   */
  export type Interaction$utilisateurArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Utilisateur
     */
    select?: UtilisateurSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Utilisateur
     */
    omit?: UtilisateurOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: UtilisateurInclude<ExtArgs> | null;
    where?: UtilisateurWhereInput;
  };

  /**
   * Interaction.faq
   */
  export type Interaction$faqArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the RepertoireFAQ
     */
    select?: RepertoireFAQSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RepertoireFAQ
     */
    omit?: RepertoireFAQOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: RepertoireFAQInclude<ExtArgs> | null;
    where?: RepertoireFAQWhereInput;
  };

  /**
   * Interaction without action
   */
  export type InteractionDefaultArgs<
    ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs,
  > = {
    /**
     * Select specific fields to fetch from the Interaction
     */
    select?: InteractionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Interaction
     */
    omit?: InteractionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: InteractionInclude<ExtArgs> | null;
  };

  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    ReadUncommitted: "ReadUncommitted";
    ReadCommitted: "ReadCommitted";
    RepeatableRead: "RepeatableRead";
    Serializable: "Serializable";
  };

  export type TransactionIsolationLevel =
    (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel];

  export const UtilisateurScalarFieldEnum: {
    id: "id";
    nom: "nom";
    email: "email";
    mot_de_passe: "mot_de_passe";
    programme: "programme";
    session: "session";
    date_derniere_connexion: "date_derniere_connexion";
    role: "role";
  };

  export type UtilisateurScalarFieldEnum =
    (typeof UtilisateurScalarFieldEnum)[keyof typeof UtilisateurScalarFieldEnum];

  export const RepertoireFAQScalarFieldEnum: {
    id: "id";
    question: "question";
    reponse: "reponse";
    categorie: "categorie";
    moderateur_id: "moderateur_id";
    type_reponse: "type_reponse";
  };

  export type RepertoireFAQScalarFieldEnum =
    (typeof RepertoireFAQScalarFieldEnum)[keyof typeof RepertoireFAQScalarFieldEnum];

  export const InteractionScalarFieldEnum: {
    id: "id";
    utilisateur_id: "utilisateur_id";
    faq_id: "faq_id";
    question_posee: "question_posee";
    reponse_envoyee: "reponse_envoyee";
    heure_date: "heure_date";
  };

  export type InteractionScalarFieldEnum =
    (typeof InteractionScalarFieldEnum)[keyof typeof InteractionScalarFieldEnum];

  export const SortOrder: {
    asc: "asc";
    desc: "desc";
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder];

  export const QueryMode: {
    default: "default";
    insensitive: "insensitive";
  };

  export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode];

  export const NullsOrder: {
    first: "first";
    last: "last";
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder];

  /**
   * Field references
   */

  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "Int"
  >;

  /**
   * Reference to a field of type 'Int[]'
   */
  export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "Int[]"
  >;

  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "String"
  >;

  /**
   * Reference to a field of type 'String[]'
   */
  export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "String[]"
  >;

  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "DateTime"
  >;

  /**
   * Reference to a field of type 'DateTime[]'
   */
  export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "DateTime[]"
  >;

  /**
   * Reference to a field of type 'role'
   */
  export type EnumroleFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "role"
  >;

  /**
   * Reference to a field of type 'role[]'
   */
  export type ListEnumroleFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "role[]"
  >;

  /**
   * Reference to a field of type 'type_reponse'
   */
  export type Enumtype_reponseFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "type_reponse"
  >;

  /**
   * Reference to a field of type 'type_reponse[]'
   */
  export type ListEnumtype_reponseFieldRefInput<$PrismaModel> =
    FieldRefInputType<$PrismaModel, "type_reponse[]">;

  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "Float"
  >;

  /**
   * Reference to a field of type 'Float[]'
   */
  export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<
    $PrismaModel,
    "Float[]"
  >;

  /**
   * Deep Input Types
   */

  export type UtilisateurWhereInput = {
    AND?: UtilisateurWhereInput | UtilisateurWhereInput[];
    OR?: UtilisateurWhereInput[];
    NOT?: UtilisateurWhereInput | UtilisateurWhereInput[];
    id?: IntFilter<"Utilisateur"> | number;
    nom?: StringFilter<"Utilisateur"> | string;
    email?: StringFilter<"Utilisateur"> | string;
    mot_de_passe?: StringNullableFilter<"Utilisateur"> | string | null;
    programme?: StringNullableFilter<"Utilisateur"> | string | null;
    session?: StringNullableFilter<"Utilisateur"> | string | null;
    date_derniere_connexion?:
      | DateTimeNullableFilter<"Utilisateur">
      | Date
      | string
      | null;
    role?: EnumroleFilter<"Utilisateur"> | $Enums.role;
    repertoireFAQ?: RepertoireFAQListRelationFilter;
    interactions?: InteractionListRelationFilter;
  };

  export type UtilisateurOrderByWithRelationInput = {
    id?: SortOrder;
    nom?: SortOrder;
    email?: SortOrder;
    mot_de_passe?: SortOrderInput | SortOrder;
    programme?: SortOrderInput | SortOrder;
    session?: SortOrderInput | SortOrder;
    date_derniere_connexion?: SortOrderInput | SortOrder;
    role?: SortOrder;
    repertoireFAQ?: RepertoireFAQOrderByRelationAggregateInput;
    interactions?: InteractionOrderByRelationAggregateInput;
  };

  export type UtilisateurWhereUniqueInput = Prisma.AtLeast<
    {
      id?: number;
      email?: string;
      AND?: UtilisateurWhereInput | UtilisateurWhereInput[];
      OR?: UtilisateurWhereInput[];
      NOT?: UtilisateurWhereInput | UtilisateurWhereInput[];
      nom?: StringFilter<"Utilisateur"> | string;
      mot_de_passe?: StringNullableFilter<"Utilisateur"> | string | null;
      programme?: StringNullableFilter<"Utilisateur"> | string | null;
      session?: StringNullableFilter<"Utilisateur"> | string | null;
      date_derniere_connexion?:
        | DateTimeNullableFilter<"Utilisateur">
        | Date
        | string
        | null;
      role?: EnumroleFilter<"Utilisateur"> | $Enums.role;
      repertoireFAQ?: RepertoireFAQListRelationFilter;
      interactions?: InteractionListRelationFilter;
    },
    "id" | "email"
  >;

  export type UtilisateurOrderByWithAggregationInput = {
    id?: SortOrder;
    nom?: SortOrder;
    email?: SortOrder;
    mot_de_passe?: SortOrderInput | SortOrder;
    programme?: SortOrderInput | SortOrder;
    session?: SortOrderInput | SortOrder;
    date_derniere_connexion?: SortOrderInput | SortOrder;
    role?: SortOrder;
    _count?: UtilisateurCountOrderByAggregateInput;
    _avg?: UtilisateurAvgOrderByAggregateInput;
    _max?: UtilisateurMaxOrderByAggregateInput;
    _min?: UtilisateurMinOrderByAggregateInput;
    _sum?: UtilisateurSumOrderByAggregateInput;
  };

  export type UtilisateurScalarWhereWithAggregatesInput = {
    AND?:
      | UtilisateurScalarWhereWithAggregatesInput
      | UtilisateurScalarWhereWithAggregatesInput[];
    OR?: UtilisateurScalarWhereWithAggregatesInput[];
    NOT?:
      | UtilisateurScalarWhereWithAggregatesInput
      | UtilisateurScalarWhereWithAggregatesInput[];
    id?: IntWithAggregatesFilter<"Utilisateur"> | number;
    nom?: StringWithAggregatesFilter<"Utilisateur"> | string;
    email?: StringWithAggregatesFilter<"Utilisateur"> | string;
    mot_de_passe?:
      | StringNullableWithAggregatesFilter<"Utilisateur">
      | string
      | null;
    programme?:
      | StringNullableWithAggregatesFilter<"Utilisateur">
      | string
      | null;
    session?: StringNullableWithAggregatesFilter<"Utilisateur"> | string | null;
    date_derniere_connexion?:
      | DateTimeNullableWithAggregatesFilter<"Utilisateur">
      | Date
      | string
      | null;
    role?: EnumroleWithAggregatesFilter<"Utilisateur"> | $Enums.role;
  };

  export type RepertoireFAQWhereInput = {
    AND?: RepertoireFAQWhereInput | RepertoireFAQWhereInput[];
    OR?: RepertoireFAQWhereInput[];
    NOT?: RepertoireFAQWhereInput | RepertoireFAQWhereInput[];
    id?: IntFilter<"RepertoireFAQ"> | number;
    question?: StringFilter<"RepertoireFAQ"> | string;
    reponse?: StringFilter<"RepertoireFAQ"> | string;
    categorie?: StringFilter<"RepertoireFAQ"> | string;
    moderateur_id?: IntFilter<"RepertoireFAQ"> | number;
    type_reponse?:
      | Enumtype_reponseFilter<"RepertoireFAQ">
      | $Enums.type_reponse;
    modificateur?: XOR<UtilisateurScalarRelationFilter, UtilisateurWhereInput>;
    interactions?: InteractionListRelationFilter;
  };

  export type RepertoireFAQOrderByWithRelationInput = {
    id?: SortOrder;
    question?: SortOrder;
    reponse?: SortOrder;
    categorie?: SortOrder;
    moderateur_id?: SortOrder;
    type_reponse?: SortOrder;
    modificateur?: UtilisateurOrderByWithRelationInput;
    interactions?: InteractionOrderByRelationAggregateInput;
  };

  export type RepertoireFAQWhereUniqueInput = Prisma.AtLeast<
    {
      id?: number;
      AND?: RepertoireFAQWhereInput | RepertoireFAQWhereInput[];
      OR?: RepertoireFAQWhereInput[];
      NOT?: RepertoireFAQWhereInput | RepertoireFAQWhereInput[];
      question?: StringFilter<"RepertoireFAQ"> | string;
      reponse?: StringFilter<"RepertoireFAQ"> | string;
      categorie?: StringFilter<"RepertoireFAQ"> | string;
      moderateur_id?: IntFilter<"RepertoireFAQ"> | number;
      type_reponse?:
        | Enumtype_reponseFilter<"RepertoireFAQ">
        | $Enums.type_reponse;
      modificateur?: XOR<
        UtilisateurScalarRelationFilter,
        UtilisateurWhereInput
      >;
      interactions?: InteractionListRelationFilter;
    },
    "id"
  >;

  export type RepertoireFAQOrderByWithAggregationInput = {
    id?: SortOrder;
    question?: SortOrder;
    reponse?: SortOrder;
    categorie?: SortOrder;
    moderateur_id?: SortOrder;
    type_reponse?: SortOrder;
    _count?: RepertoireFAQCountOrderByAggregateInput;
    _avg?: RepertoireFAQAvgOrderByAggregateInput;
    _max?: RepertoireFAQMaxOrderByAggregateInput;
    _min?: RepertoireFAQMinOrderByAggregateInput;
    _sum?: RepertoireFAQSumOrderByAggregateInput;
  };

  export type RepertoireFAQScalarWhereWithAggregatesInput = {
    AND?:
      | RepertoireFAQScalarWhereWithAggregatesInput
      | RepertoireFAQScalarWhereWithAggregatesInput[];
    OR?: RepertoireFAQScalarWhereWithAggregatesInput[];
    NOT?:
      | RepertoireFAQScalarWhereWithAggregatesInput
      | RepertoireFAQScalarWhereWithAggregatesInput[];
    id?: IntWithAggregatesFilter<"RepertoireFAQ"> | number;
    question?: StringWithAggregatesFilter<"RepertoireFAQ"> | string;
    reponse?: StringWithAggregatesFilter<"RepertoireFAQ"> | string;
    categorie?: StringWithAggregatesFilter<"RepertoireFAQ"> | string;
    moderateur_id?: IntWithAggregatesFilter<"RepertoireFAQ"> | number;
    type_reponse?:
      | Enumtype_reponseWithAggregatesFilter<"RepertoireFAQ">
      | $Enums.type_reponse;
  };

  export type InteractionWhereInput = {
    AND?: InteractionWhereInput | InteractionWhereInput[];
    OR?: InteractionWhereInput[];
    NOT?: InteractionWhereInput | InteractionWhereInput[];
    id?: IntFilter<"Interaction"> | number;
    utilisateur_id?: IntNullableFilter<"Interaction"> | number | null;
    faq_id?: IntNullableFilter<"Interaction"> | number | null;
    question_posee?: StringFilter<"Interaction"> | string;
    reponse_envoyee?: StringFilter<"Interaction"> | string;
    heure_date?: DateTimeFilter<"Interaction"> | Date | string;
    utilisateur?: XOR<
      UtilisateurNullableScalarRelationFilter,
      UtilisateurWhereInput
    > | null;
    faq?: XOR<
      RepertoireFAQNullableScalarRelationFilter,
      RepertoireFAQWhereInput
    > | null;
  };

  export type InteractionOrderByWithRelationInput = {
    id?: SortOrder;
    utilisateur_id?: SortOrderInput | SortOrder;
    faq_id?: SortOrderInput | SortOrder;
    question_posee?: SortOrder;
    reponse_envoyee?: SortOrder;
    heure_date?: SortOrder;
    utilisateur?: UtilisateurOrderByWithRelationInput;
    faq?: RepertoireFAQOrderByWithRelationInput;
  };

  export type InteractionWhereUniqueInput = Prisma.AtLeast<
    {
      id?: number;
      AND?: InteractionWhereInput | InteractionWhereInput[];
      OR?: InteractionWhereInput[];
      NOT?: InteractionWhereInput | InteractionWhereInput[];
      utilisateur_id?: IntNullableFilter<"Interaction"> | number | null;
      faq_id?: IntNullableFilter<"Interaction"> | number | null;
      question_posee?: StringFilter<"Interaction"> | string;
      reponse_envoyee?: StringFilter<"Interaction"> | string;
      heure_date?: DateTimeFilter<"Interaction"> | Date | string;
      utilisateur?: XOR<
        UtilisateurNullableScalarRelationFilter,
        UtilisateurWhereInput
      > | null;
      faq?: XOR<
        RepertoireFAQNullableScalarRelationFilter,
        RepertoireFAQWhereInput
      > | null;
    },
    "id"
  >;

  export type InteractionOrderByWithAggregationInput = {
    id?: SortOrder;
    utilisateur_id?: SortOrderInput | SortOrder;
    faq_id?: SortOrderInput | SortOrder;
    question_posee?: SortOrder;
    reponse_envoyee?: SortOrder;
    heure_date?: SortOrder;
    _count?: InteractionCountOrderByAggregateInput;
    _avg?: InteractionAvgOrderByAggregateInput;
    _max?: InteractionMaxOrderByAggregateInput;
    _min?: InteractionMinOrderByAggregateInput;
    _sum?: InteractionSumOrderByAggregateInput;
  };

  export type InteractionScalarWhereWithAggregatesInput = {
    AND?:
      | InteractionScalarWhereWithAggregatesInput
      | InteractionScalarWhereWithAggregatesInput[];
    OR?: InteractionScalarWhereWithAggregatesInput[];
    NOT?:
      | InteractionScalarWhereWithAggregatesInput
      | InteractionScalarWhereWithAggregatesInput[];
    id?: IntWithAggregatesFilter<"Interaction"> | number;
    utilisateur_id?:
      | IntNullableWithAggregatesFilter<"Interaction">
      | number
      | null;
    faq_id?: IntNullableWithAggregatesFilter<"Interaction"> | number | null;
    question_posee?: StringWithAggregatesFilter<"Interaction"> | string;
    reponse_envoyee?: StringWithAggregatesFilter<"Interaction"> | string;
    heure_date?: DateTimeWithAggregatesFilter<"Interaction"> | Date | string;
  };

  export type UtilisateurCreateInput = {
    nom: string;
    email: string;
    mot_de_passe?: string | null;
    programme?: string | null;
    session?: string | null;
    date_derniere_connexion?: Date | string | null;
    role: $Enums.role;
    repertoireFAQ?: RepertoireFAQCreateNestedManyWithoutModificateurInput;
    interactions?: InteractionCreateNestedManyWithoutUtilisateurInput;
  };

  export type UtilisateurUncheckedCreateInput = {
    id?: number;
    nom: string;
    email: string;
    mot_de_passe?: string | null;
    programme?: string | null;
    session?: string | null;
    date_derniere_connexion?: Date | string | null;
    role: $Enums.role;
    repertoireFAQ?: RepertoireFAQUncheckedCreateNestedManyWithoutModificateurInput;
    interactions?: InteractionUncheckedCreateNestedManyWithoutUtilisateurInput;
  };

  export type UtilisateurUpdateInput = {
    nom?: StringFieldUpdateOperationsInput | string;
    email?: StringFieldUpdateOperationsInput | string;
    mot_de_passe?: NullableStringFieldUpdateOperationsInput | string | null;
    programme?: NullableStringFieldUpdateOperationsInput | string | null;
    session?: NullableStringFieldUpdateOperationsInput | string | null;
    date_derniere_connexion?:
      | NullableDateTimeFieldUpdateOperationsInput
      | Date
      | string
      | null;
    role?: EnumroleFieldUpdateOperationsInput | $Enums.role;
    repertoireFAQ?: RepertoireFAQUpdateManyWithoutModificateurNestedInput;
    interactions?: InteractionUpdateManyWithoutUtilisateurNestedInput;
  };

  export type UtilisateurUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number;
    nom?: StringFieldUpdateOperationsInput | string;
    email?: StringFieldUpdateOperationsInput | string;
    mot_de_passe?: NullableStringFieldUpdateOperationsInput | string | null;
    programme?: NullableStringFieldUpdateOperationsInput | string | null;
    session?: NullableStringFieldUpdateOperationsInput | string | null;
    date_derniere_connexion?:
      | NullableDateTimeFieldUpdateOperationsInput
      | Date
      | string
      | null;
    role?: EnumroleFieldUpdateOperationsInput | $Enums.role;
    repertoireFAQ?: RepertoireFAQUncheckedUpdateManyWithoutModificateurNestedInput;
    interactions?: InteractionUncheckedUpdateManyWithoutUtilisateurNestedInput;
  };

  export type UtilisateurCreateManyInput = {
    id?: number;
    nom: string;
    email: string;
    mot_de_passe?: string | null;
    programme?: string | null;
    session?: string | null;
    date_derniere_connexion?: Date | string | null;
    role: $Enums.role;
  };

  export type UtilisateurUpdateManyMutationInput = {
    nom?: StringFieldUpdateOperationsInput | string;
    email?: StringFieldUpdateOperationsInput | string;
    mot_de_passe?: NullableStringFieldUpdateOperationsInput | string | null;
    programme?: NullableStringFieldUpdateOperationsInput | string | null;
    session?: NullableStringFieldUpdateOperationsInput | string | null;
    date_derniere_connexion?:
      | NullableDateTimeFieldUpdateOperationsInput
      | Date
      | string
      | null;
    role?: EnumroleFieldUpdateOperationsInput | $Enums.role;
  };

  export type UtilisateurUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number;
    nom?: StringFieldUpdateOperationsInput | string;
    email?: StringFieldUpdateOperationsInput | string;
    mot_de_passe?: NullableStringFieldUpdateOperationsInput | string | null;
    programme?: NullableStringFieldUpdateOperationsInput | string | null;
    session?: NullableStringFieldUpdateOperationsInput | string | null;
    date_derniere_connexion?:
      | NullableDateTimeFieldUpdateOperationsInput
      | Date
      | string
      | null;
    role?: EnumroleFieldUpdateOperationsInput | $Enums.role;
  };

  export type RepertoireFAQCreateInput = {
    question: string;
    reponse: string;
    categorie: string;
    type_reponse: $Enums.type_reponse;
    modificateur: UtilisateurCreateNestedOneWithoutRepertoireFAQInput;
    interactions?: InteractionCreateNestedManyWithoutFaqInput;
  };

  export type RepertoireFAQUncheckedCreateInput = {
    id?: number;
    question: string;
    reponse: string;
    categorie: string;
    moderateur_id: number;
    type_reponse: $Enums.type_reponse;
    interactions?: InteractionUncheckedCreateNestedManyWithoutFaqInput;
  };

  export type RepertoireFAQUpdateInput = {
    question?: StringFieldUpdateOperationsInput | string;
    reponse?: StringFieldUpdateOperationsInput | string;
    categorie?: StringFieldUpdateOperationsInput | string;
    type_reponse?:
      | Enumtype_reponseFieldUpdateOperationsInput
      | $Enums.type_reponse;
    modificateur?: UtilisateurUpdateOneRequiredWithoutRepertoireFAQNestedInput;
    interactions?: InteractionUpdateManyWithoutFaqNestedInput;
  };

  export type RepertoireFAQUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number;
    question?: StringFieldUpdateOperationsInput | string;
    reponse?: StringFieldUpdateOperationsInput | string;
    categorie?: StringFieldUpdateOperationsInput | string;
    moderateur_id?: IntFieldUpdateOperationsInput | number;
    type_reponse?:
      | Enumtype_reponseFieldUpdateOperationsInput
      | $Enums.type_reponse;
    interactions?: InteractionUncheckedUpdateManyWithoutFaqNestedInput;
  };

  export type RepertoireFAQCreateManyInput = {
    id?: number;
    question: string;
    reponse: string;
    categorie: string;
    moderateur_id: number;
    type_reponse: $Enums.type_reponse;
  };

  export type RepertoireFAQUpdateManyMutationInput = {
    question?: StringFieldUpdateOperationsInput | string;
    reponse?: StringFieldUpdateOperationsInput | string;
    categorie?: StringFieldUpdateOperationsInput | string;
    type_reponse?:
      | Enumtype_reponseFieldUpdateOperationsInput
      | $Enums.type_reponse;
  };

  export type RepertoireFAQUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number;
    question?: StringFieldUpdateOperationsInput | string;
    reponse?: StringFieldUpdateOperationsInput | string;
    categorie?: StringFieldUpdateOperationsInput | string;
    moderateur_id?: IntFieldUpdateOperationsInput | number;
    type_reponse?:
      | Enumtype_reponseFieldUpdateOperationsInput
      | $Enums.type_reponse;
  };

  export type InteractionCreateInput = {
    question_posee: string;
    reponse_envoyee: string;
    heure_date?: Date | string;
    utilisateur?: UtilisateurCreateNestedOneWithoutInteractionsInput;
    faq?: RepertoireFAQCreateNestedOneWithoutInteractionsInput;
  };

  export type InteractionUncheckedCreateInput = {
    id?: number;
    utilisateur_id?: number | null;
    faq_id?: number | null;
    question_posee: string;
    reponse_envoyee: string;
    heure_date?: Date | string;
  };

  export type InteractionUpdateInput = {
    question_posee?: StringFieldUpdateOperationsInput | string;
    reponse_envoyee?: StringFieldUpdateOperationsInput | string;
    heure_date?: DateTimeFieldUpdateOperationsInput | Date | string;
    utilisateur?: UtilisateurUpdateOneWithoutInteractionsNestedInput;
    faq?: RepertoireFAQUpdateOneWithoutInteractionsNestedInput;
  };

  export type InteractionUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number;
    utilisateur_id?: NullableIntFieldUpdateOperationsInput | number | null;
    faq_id?: NullableIntFieldUpdateOperationsInput | number | null;
    question_posee?: StringFieldUpdateOperationsInput | string;
    reponse_envoyee?: StringFieldUpdateOperationsInput | string;
    heure_date?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type InteractionCreateManyInput = {
    id?: number;
    utilisateur_id?: number | null;
    faq_id?: number | null;
    question_posee: string;
    reponse_envoyee: string;
    heure_date?: Date | string;
  };

  export type InteractionUpdateManyMutationInput = {
    question_posee?: StringFieldUpdateOperationsInput | string;
    reponse_envoyee?: StringFieldUpdateOperationsInput | string;
    heure_date?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type InteractionUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number;
    utilisateur_id?: NullableIntFieldUpdateOperationsInput | number | null;
    faq_id?: NullableIntFieldUpdateOperationsInput | number | null;
    question_posee?: StringFieldUpdateOperationsInput | string;
    reponse_envoyee?: StringFieldUpdateOperationsInput | string;
    heure_date?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>;
    in?: number[] | ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>;
    lt?: number | IntFieldRefInput<$PrismaModel>;
    lte?: number | IntFieldRefInput<$PrismaModel>;
    gt?: number | IntFieldRefInput<$PrismaModel>;
    gte?: number | IntFieldRefInput<$PrismaModel>;
    not?: NestedIntFilter<$PrismaModel> | number;
  };

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>;
    in?: string[] | ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    contains?: string | StringFieldRefInput<$PrismaModel>;
    startsWith?: string | StringFieldRefInput<$PrismaModel>;
    endsWith?: string | StringFieldRefInput<$PrismaModel>;
    mode?: QueryMode;
    not?: NestedStringFilter<$PrismaModel> | string;
  };

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    contains?: string | StringFieldRefInput<$PrismaModel>;
    startsWith?: string | StringFieldRefInput<$PrismaModel>;
    endsWith?: string | StringFieldRefInput<$PrismaModel>;
    mode?: QueryMode;
    not?: NestedStringNullableFilter<$PrismaModel> | string | null;
  };

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
  };

  export type EnumroleFilter<$PrismaModel = never> = {
    equals?: $Enums.role | EnumroleFieldRefInput<$PrismaModel>;
    in?: $Enums.role[] | ListEnumroleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.role[] | ListEnumroleFieldRefInput<$PrismaModel>;
    not?: NestedEnumroleFilter<$PrismaModel> | $Enums.role;
  };

  export type RepertoireFAQListRelationFilter = {
    every?: RepertoireFAQWhereInput;
    some?: RepertoireFAQWhereInput;
    none?: RepertoireFAQWhereInput;
  };

  export type InteractionListRelationFilter = {
    every?: InteractionWhereInput;
    some?: InteractionWhereInput;
    none?: InteractionWhereInput;
  };

  export type SortOrderInput = {
    sort: SortOrder;
    nulls?: NullsOrder;
  };

  export type RepertoireFAQOrderByRelationAggregateInput = {
    _count?: SortOrder;
  };

  export type InteractionOrderByRelationAggregateInput = {
    _count?: SortOrder;
  };

  export type UtilisateurCountOrderByAggregateInput = {
    id?: SortOrder;
    nom?: SortOrder;
    email?: SortOrder;
    mot_de_passe?: SortOrder;
    programme?: SortOrder;
    session?: SortOrder;
    date_derniere_connexion?: SortOrder;
    role?: SortOrder;
  };

  export type UtilisateurAvgOrderByAggregateInput = {
    id?: SortOrder;
  };

  export type UtilisateurMaxOrderByAggregateInput = {
    id?: SortOrder;
    nom?: SortOrder;
    email?: SortOrder;
    mot_de_passe?: SortOrder;
    programme?: SortOrder;
    session?: SortOrder;
    date_derniere_connexion?: SortOrder;
    role?: SortOrder;
  };

  export type UtilisateurMinOrderByAggregateInput = {
    id?: SortOrder;
    nom?: SortOrder;
    email?: SortOrder;
    mot_de_passe?: SortOrder;
    programme?: SortOrder;
    session?: SortOrder;
    date_derniere_connexion?: SortOrder;
    role?: SortOrder;
  };

  export type UtilisateurSumOrderByAggregateInput = {
    id?: SortOrder;
  };

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>;
    in?: number[] | ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>;
    lt?: number | IntFieldRefInput<$PrismaModel>;
    lte?: number | IntFieldRefInput<$PrismaModel>;
    gt?: number | IntFieldRefInput<$PrismaModel>;
    gte?: number | IntFieldRefInput<$PrismaModel>;
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number;
    _count?: NestedIntFilter<$PrismaModel>;
    _avg?: NestedFloatFilter<$PrismaModel>;
    _sum?: NestedIntFilter<$PrismaModel>;
    _min?: NestedIntFilter<$PrismaModel>;
    _max?: NestedIntFilter<$PrismaModel>;
  };

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>;
    in?: string[] | ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    contains?: string | StringFieldRefInput<$PrismaModel>;
    startsWith?: string | StringFieldRefInput<$PrismaModel>;
    endsWith?: string | StringFieldRefInput<$PrismaModel>;
    mode?: QueryMode;
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: NestedIntFilter<$PrismaModel>;
    _min?: NestedStringFilter<$PrismaModel>;
    _max?: NestedStringFilter<$PrismaModel>;
  };

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    contains?: string | StringFieldRefInput<$PrismaModel>;
    startsWith?: string | StringFieldRefInput<$PrismaModel>;
    endsWith?: string | StringFieldRefInput<$PrismaModel>;
    mode?: QueryMode;
    not?:
      | NestedStringNullableWithAggregatesFilter<$PrismaModel>
      | string
      | null;
    _count?: NestedIntNullableFilter<$PrismaModel>;
    _min?: NestedStringNullableFilter<$PrismaModel>;
    _max?: NestedStringNullableFilter<$PrismaModel>;
  };

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    not?:
      | NestedDateTimeNullableWithAggregatesFilter<$PrismaModel>
      | Date
      | string
      | null;
    _count?: NestedIntNullableFilter<$PrismaModel>;
    _min?: NestedDateTimeNullableFilter<$PrismaModel>;
    _max?: NestedDateTimeNullableFilter<$PrismaModel>;
  };

  export type EnumroleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.role | EnumroleFieldRefInput<$PrismaModel>;
    in?: $Enums.role[] | ListEnumroleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.role[] | ListEnumroleFieldRefInput<$PrismaModel>;
    not?: NestedEnumroleWithAggregatesFilter<$PrismaModel> | $Enums.role;
    _count?: NestedIntFilter<$PrismaModel>;
    _min?: NestedEnumroleFilter<$PrismaModel>;
    _max?: NestedEnumroleFilter<$PrismaModel>;
  };

  export type Enumtype_reponseFilter<$PrismaModel = never> = {
    equals?: $Enums.type_reponse | Enumtype_reponseFieldRefInput<$PrismaModel>;
    in?:
      | $Enums.type_reponse[]
      | ListEnumtype_reponseFieldRefInput<$PrismaModel>;
    notIn?:
      | $Enums.type_reponse[]
      | ListEnumtype_reponseFieldRefInput<$PrismaModel>;
    not?: NestedEnumtype_reponseFilter<$PrismaModel> | $Enums.type_reponse;
  };

  export type UtilisateurScalarRelationFilter = {
    is?: UtilisateurWhereInput;
    isNot?: UtilisateurWhereInput;
  };

  export type RepertoireFAQCountOrderByAggregateInput = {
    id?: SortOrder;
    question?: SortOrder;
    reponse?: SortOrder;
    categorie?: SortOrder;
    moderateur_id?: SortOrder;
    type_reponse?: SortOrder;
  };

  export type RepertoireFAQAvgOrderByAggregateInput = {
    id?: SortOrder;
    moderateur_id?: SortOrder;
  };

  export type RepertoireFAQMaxOrderByAggregateInput = {
    id?: SortOrder;
    question?: SortOrder;
    reponse?: SortOrder;
    categorie?: SortOrder;
    moderateur_id?: SortOrder;
    type_reponse?: SortOrder;
  };

  export type RepertoireFAQMinOrderByAggregateInput = {
    id?: SortOrder;
    question?: SortOrder;
    reponse?: SortOrder;
    categorie?: SortOrder;
    moderateur_id?: SortOrder;
    type_reponse?: SortOrder;
  };

  export type RepertoireFAQSumOrderByAggregateInput = {
    id?: SortOrder;
    moderateur_id?: SortOrder;
  };

  export type Enumtype_reponseWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.type_reponse | Enumtype_reponseFieldRefInput<$PrismaModel>;
    in?:
      | $Enums.type_reponse[]
      | ListEnumtype_reponseFieldRefInput<$PrismaModel>;
    notIn?:
      | $Enums.type_reponse[]
      | ListEnumtype_reponseFieldRefInput<$PrismaModel>;
    not?:
      | NestedEnumtype_reponseWithAggregatesFilter<$PrismaModel>
      | $Enums.type_reponse;
    _count?: NestedIntFilter<$PrismaModel>;
    _min?: NestedEnumtype_reponseFilter<$PrismaModel>;
    _max?: NestedEnumtype_reponseFilter<$PrismaModel>;
  };

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | IntFieldRefInput<$PrismaModel>;
    lte?: number | IntFieldRefInput<$PrismaModel>;
    gt?: number | IntFieldRefInput<$PrismaModel>;
    gte?: number | IntFieldRefInput<$PrismaModel>;
    not?: NestedIntNullableFilter<$PrismaModel> | number | null;
  };

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string;
  };

  export type UtilisateurNullableScalarRelationFilter = {
    is?: UtilisateurWhereInput | null;
    isNot?: UtilisateurWhereInput | null;
  };

  export type RepertoireFAQNullableScalarRelationFilter = {
    is?: RepertoireFAQWhereInput | null;
    isNot?: RepertoireFAQWhereInput | null;
  };

  export type InteractionCountOrderByAggregateInput = {
    id?: SortOrder;
    utilisateur_id?: SortOrder;
    faq_id?: SortOrder;
    question_posee?: SortOrder;
    reponse_envoyee?: SortOrder;
    heure_date?: SortOrder;
  };

  export type InteractionAvgOrderByAggregateInput = {
    id?: SortOrder;
    utilisateur_id?: SortOrder;
    faq_id?: SortOrder;
  };

  export type InteractionMaxOrderByAggregateInput = {
    id?: SortOrder;
    utilisateur_id?: SortOrder;
    faq_id?: SortOrder;
    question_posee?: SortOrder;
    reponse_envoyee?: SortOrder;
    heure_date?: SortOrder;
  };

  export type InteractionMinOrderByAggregateInput = {
    id?: SortOrder;
    utilisateur_id?: SortOrder;
    faq_id?: SortOrder;
    question_posee?: SortOrder;
    reponse_envoyee?: SortOrder;
    heure_date?: SortOrder;
  };

  export type InteractionSumOrderByAggregateInput = {
    id?: SortOrder;
    utilisateur_id?: SortOrder;
    faq_id?: SortOrder;
  };

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | IntFieldRefInput<$PrismaModel>;
    lte?: number | IntFieldRefInput<$PrismaModel>;
    gt?: number | IntFieldRefInput<$PrismaModel>;
    gte?: number | IntFieldRefInput<$PrismaModel>;
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: NestedIntNullableFilter<$PrismaModel>;
    _avg?: NestedFloatNullableFilter<$PrismaModel>;
    _sum?: NestedIntNullableFilter<$PrismaModel>;
    _min?: NestedIntNullableFilter<$PrismaModel>;
    _max?: NestedIntNullableFilter<$PrismaModel>;
  };

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: NestedIntFilter<$PrismaModel>;
    _min?: NestedDateTimeFilter<$PrismaModel>;
    _max?: NestedDateTimeFilter<$PrismaModel>;
  };

  export type RepertoireFAQCreateNestedManyWithoutModificateurInput = {
    create?:
      | XOR<
          RepertoireFAQCreateWithoutModificateurInput,
          RepertoireFAQUncheckedCreateWithoutModificateurInput
        >
      | RepertoireFAQCreateWithoutModificateurInput[]
      | RepertoireFAQUncheckedCreateWithoutModificateurInput[];
    connectOrCreate?:
      | RepertoireFAQCreateOrConnectWithoutModificateurInput
      | RepertoireFAQCreateOrConnectWithoutModificateurInput[];
    createMany?: RepertoireFAQCreateManyModificateurInputEnvelope;
    connect?: RepertoireFAQWhereUniqueInput | RepertoireFAQWhereUniqueInput[];
  };

  export type InteractionCreateNestedManyWithoutUtilisateurInput = {
    create?:
      | XOR<
          InteractionCreateWithoutUtilisateurInput,
          InteractionUncheckedCreateWithoutUtilisateurInput
        >
      | InteractionCreateWithoutUtilisateurInput[]
      | InteractionUncheckedCreateWithoutUtilisateurInput[];
    connectOrCreate?:
      | InteractionCreateOrConnectWithoutUtilisateurInput
      | InteractionCreateOrConnectWithoutUtilisateurInput[];
    createMany?: InteractionCreateManyUtilisateurInputEnvelope;
    connect?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
  };

  export type RepertoireFAQUncheckedCreateNestedManyWithoutModificateurInput = {
    create?:
      | XOR<
          RepertoireFAQCreateWithoutModificateurInput,
          RepertoireFAQUncheckedCreateWithoutModificateurInput
        >
      | RepertoireFAQCreateWithoutModificateurInput[]
      | RepertoireFAQUncheckedCreateWithoutModificateurInput[];
    connectOrCreate?:
      | RepertoireFAQCreateOrConnectWithoutModificateurInput
      | RepertoireFAQCreateOrConnectWithoutModificateurInput[];
    createMany?: RepertoireFAQCreateManyModificateurInputEnvelope;
    connect?: RepertoireFAQWhereUniqueInput | RepertoireFAQWhereUniqueInput[];
  };

  export type InteractionUncheckedCreateNestedManyWithoutUtilisateurInput = {
    create?:
      | XOR<
          InteractionCreateWithoutUtilisateurInput,
          InteractionUncheckedCreateWithoutUtilisateurInput
        >
      | InteractionCreateWithoutUtilisateurInput[]
      | InteractionUncheckedCreateWithoutUtilisateurInput[];
    connectOrCreate?:
      | InteractionCreateOrConnectWithoutUtilisateurInput
      | InteractionCreateOrConnectWithoutUtilisateurInput[];
    createMany?: InteractionCreateManyUtilisateurInputEnvelope;
    connect?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
  };

  export type StringFieldUpdateOperationsInput = {
    set?: string;
  };

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
  };

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null;
  };

  export type EnumroleFieldUpdateOperationsInput = {
    set?: $Enums.role;
  };

  export type RepertoireFAQUpdateManyWithoutModificateurNestedInput = {
    create?:
      | XOR<
          RepertoireFAQCreateWithoutModificateurInput,
          RepertoireFAQUncheckedCreateWithoutModificateurInput
        >
      | RepertoireFAQCreateWithoutModificateurInput[]
      | RepertoireFAQUncheckedCreateWithoutModificateurInput[];
    connectOrCreate?:
      | RepertoireFAQCreateOrConnectWithoutModificateurInput
      | RepertoireFAQCreateOrConnectWithoutModificateurInput[];
    upsert?:
      | RepertoireFAQUpsertWithWhereUniqueWithoutModificateurInput
      | RepertoireFAQUpsertWithWhereUniqueWithoutModificateurInput[];
    createMany?: RepertoireFAQCreateManyModificateurInputEnvelope;
    set?: RepertoireFAQWhereUniqueInput | RepertoireFAQWhereUniqueInput[];
    disconnect?:
      | RepertoireFAQWhereUniqueInput
      | RepertoireFAQWhereUniqueInput[];
    delete?: RepertoireFAQWhereUniqueInput | RepertoireFAQWhereUniqueInput[];
    connect?: RepertoireFAQWhereUniqueInput | RepertoireFAQWhereUniqueInput[];
    update?:
      | RepertoireFAQUpdateWithWhereUniqueWithoutModificateurInput
      | RepertoireFAQUpdateWithWhereUniqueWithoutModificateurInput[];
    updateMany?:
      | RepertoireFAQUpdateManyWithWhereWithoutModificateurInput
      | RepertoireFAQUpdateManyWithWhereWithoutModificateurInput[];
    deleteMany?:
      | RepertoireFAQScalarWhereInput
      | RepertoireFAQScalarWhereInput[];
  };

  export type InteractionUpdateManyWithoutUtilisateurNestedInput = {
    create?:
      | XOR<
          InteractionCreateWithoutUtilisateurInput,
          InteractionUncheckedCreateWithoutUtilisateurInput
        >
      | InteractionCreateWithoutUtilisateurInput[]
      | InteractionUncheckedCreateWithoutUtilisateurInput[];
    connectOrCreate?:
      | InteractionCreateOrConnectWithoutUtilisateurInput
      | InteractionCreateOrConnectWithoutUtilisateurInput[];
    upsert?:
      | InteractionUpsertWithWhereUniqueWithoutUtilisateurInput
      | InteractionUpsertWithWhereUniqueWithoutUtilisateurInput[];
    createMany?: InteractionCreateManyUtilisateurInputEnvelope;
    set?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    disconnect?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    delete?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    connect?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    update?:
      | InteractionUpdateWithWhereUniqueWithoutUtilisateurInput
      | InteractionUpdateWithWhereUniqueWithoutUtilisateurInput[];
    updateMany?:
      | InteractionUpdateManyWithWhereWithoutUtilisateurInput
      | InteractionUpdateManyWithWhereWithoutUtilisateurInput[];
    deleteMany?: InteractionScalarWhereInput | InteractionScalarWhereInput[];
  };

  export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
  };

  export type RepertoireFAQUncheckedUpdateManyWithoutModificateurNestedInput = {
    create?:
      | XOR<
          RepertoireFAQCreateWithoutModificateurInput,
          RepertoireFAQUncheckedCreateWithoutModificateurInput
        >
      | RepertoireFAQCreateWithoutModificateurInput[]
      | RepertoireFAQUncheckedCreateWithoutModificateurInput[];
    connectOrCreate?:
      | RepertoireFAQCreateOrConnectWithoutModificateurInput
      | RepertoireFAQCreateOrConnectWithoutModificateurInput[];
    upsert?:
      | RepertoireFAQUpsertWithWhereUniqueWithoutModificateurInput
      | RepertoireFAQUpsertWithWhereUniqueWithoutModificateurInput[];
    createMany?: RepertoireFAQCreateManyModificateurInputEnvelope;
    set?: RepertoireFAQWhereUniqueInput | RepertoireFAQWhereUniqueInput[];
    disconnect?:
      | RepertoireFAQWhereUniqueInput
      | RepertoireFAQWhereUniqueInput[];
    delete?: RepertoireFAQWhereUniqueInput | RepertoireFAQWhereUniqueInput[];
    connect?: RepertoireFAQWhereUniqueInput | RepertoireFAQWhereUniqueInput[];
    update?:
      | RepertoireFAQUpdateWithWhereUniqueWithoutModificateurInput
      | RepertoireFAQUpdateWithWhereUniqueWithoutModificateurInput[];
    updateMany?:
      | RepertoireFAQUpdateManyWithWhereWithoutModificateurInput
      | RepertoireFAQUpdateManyWithWhereWithoutModificateurInput[];
    deleteMany?:
      | RepertoireFAQScalarWhereInput
      | RepertoireFAQScalarWhereInput[];
  };

  export type InteractionUncheckedUpdateManyWithoutUtilisateurNestedInput = {
    create?:
      | XOR<
          InteractionCreateWithoutUtilisateurInput,
          InteractionUncheckedCreateWithoutUtilisateurInput
        >
      | InteractionCreateWithoutUtilisateurInput[]
      | InteractionUncheckedCreateWithoutUtilisateurInput[];
    connectOrCreate?:
      | InteractionCreateOrConnectWithoutUtilisateurInput
      | InteractionCreateOrConnectWithoutUtilisateurInput[];
    upsert?:
      | InteractionUpsertWithWhereUniqueWithoutUtilisateurInput
      | InteractionUpsertWithWhereUniqueWithoutUtilisateurInput[];
    createMany?: InteractionCreateManyUtilisateurInputEnvelope;
    set?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    disconnect?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    delete?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    connect?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    update?:
      | InteractionUpdateWithWhereUniqueWithoutUtilisateurInput
      | InteractionUpdateWithWhereUniqueWithoutUtilisateurInput[];
    updateMany?:
      | InteractionUpdateManyWithWhereWithoutUtilisateurInput
      | InteractionUpdateManyWithWhereWithoutUtilisateurInput[];
    deleteMany?: InteractionScalarWhereInput | InteractionScalarWhereInput[];
  };

  export type UtilisateurCreateNestedOneWithoutRepertoireFAQInput = {
    create?: XOR<
      UtilisateurCreateWithoutRepertoireFAQInput,
      UtilisateurUncheckedCreateWithoutRepertoireFAQInput
    >;
    connectOrCreate?: UtilisateurCreateOrConnectWithoutRepertoireFAQInput;
    connect?: UtilisateurWhereUniqueInput;
  };

  export type InteractionCreateNestedManyWithoutFaqInput = {
    create?:
      | XOR<
          InteractionCreateWithoutFaqInput,
          InteractionUncheckedCreateWithoutFaqInput
        >
      | InteractionCreateWithoutFaqInput[]
      | InteractionUncheckedCreateWithoutFaqInput[];
    connectOrCreate?:
      | InteractionCreateOrConnectWithoutFaqInput
      | InteractionCreateOrConnectWithoutFaqInput[];
    createMany?: InteractionCreateManyFaqInputEnvelope;
    connect?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
  };

  export type InteractionUncheckedCreateNestedManyWithoutFaqInput = {
    create?:
      | XOR<
          InteractionCreateWithoutFaqInput,
          InteractionUncheckedCreateWithoutFaqInput
        >
      | InteractionCreateWithoutFaqInput[]
      | InteractionUncheckedCreateWithoutFaqInput[];
    connectOrCreate?:
      | InteractionCreateOrConnectWithoutFaqInput
      | InteractionCreateOrConnectWithoutFaqInput[];
    createMany?: InteractionCreateManyFaqInputEnvelope;
    connect?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
  };

  export type Enumtype_reponseFieldUpdateOperationsInput = {
    set?: $Enums.type_reponse;
  };

  export type UtilisateurUpdateOneRequiredWithoutRepertoireFAQNestedInput = {
    create?: XOR<
      UtilisateurCreateWithoutRepertoireFAQInput,
      UtilisateurUncheckedCreateWithoutRepertoireFAQInput
    >;
    connectOrCreate?: UtilisateurCreateOrConnectWithoutRepertoireFAQInput;
    upsert?: UtilisateurUpsertWithoutRepertoireFAQInput;
    connect?: UtilisateurWhereUniqueInput;
    update?: XOR<
      XOR<
        UtilisateurUpdateToOneWithWhereWithoutRepertoireFAQInput,
        UtilisateurUpdateWithoutRepertoireFAQInput
      >,
      UtilisateurUncheckedUpdateWithoutRepertoireFAQInput
    >;
  };

  export type InteractionUpdateManyWithoutFaqNestedInput = {
    create?:
      | XOR<
          InteractionCreateWithoutFaqInput,
          InteractionUncheckedCreateWithoutFaqInput
        >
      | InteractionCreateWithoutFaqInput[]
      | InteractionUncheckedCreateWithoutFaqInput[];
    connectOrCreate?:
      | InteractionCreateOrConnectWithoutFaqInput
      | InteractionCreateOrConnectWithoutFaqInput[];
    upsert?:
      | InteractionUpsertWithWhereUniqueWithoutFaqInput
      | InteractionUpsertWithWhereUniqueWithoutFaqInput[];
    createMany?: InteractionCreateManyFaqInputEnvelope;
    set?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    disconnect?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    delete?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    connect?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    update?:
      | InteractionUpdateWithWhereUniqueWithoutFaqInput
      | InteractionUpdateWithWhereUniqueWithoutFaqInput[];
    updateMany?:
      | InteractionUpdateManyWithWhereWithoutFaqInput
      | InteractionUpdateManyWithWhereWithoutFaqInput[];
    deleteMany?: InteractionScalarWhereInput | InteractionScalarWhereInput[];
  };

  export type InteractionUncheckedUpdateManyWithoutFaqNestedInput = {
    create?:
      | XOR<
          InteractionCreateWithoutFaqInput,
          InteractionUncheckedCreateWithoutFaqInput
        >
      | InteractionCreateWithoutFaqInput[]
      | InteractionUncheckedCreateWithoutFaqInput[];
    connectOrCreate?:
      | InteractionCreateOrConnectWithoutFaqInput
      | InteractionCreateOrConnectWithoutFaqInput[];
    upsert?:
      | InteractionUpsertWithWhereUniqueWithoutFaqInput
      | InteractionUpsertWithWhereUniqueWithoutFaqInput[];
    createMany?: InteractionCreateManyFaqInputEnvelope;
    set?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    disconnect?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    delete?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    connect?: InteractionWhereUniqueInput | InteractionWhereUniqueInput[];
    update?:
      | InteractionUpdateWithWhereUniqueWithoutFaqInput
      | InteractionUpdateWithWhereUniqueWithoutFaqInput[];
    updateMany?:
      | InteractionUpdateManyWithWhereWithoutFaqInput
      | InteractionUpdateManyWithWhereWithoutFaqInput[];
    deleteMany?: InteractionScalarWhereInput | InteractionScalarWhereInput[];
  };

  export type UtilisateurCreateNestedOneWithoutInteractionsInput = {
    create?: XOR<
      UtilisateurCreateWithoutInteractionsInput,
      UtilisateurUncheckedCreateWithoutInteractionsInput
    >;
    connectOrCreate?: UtilisateurCreateOrConnectWithoutInteractionsInput;
    connect?: UtilisateurWhereUniqueInput;
  };

  export type RepertoireFAQCreateNestedOneWithoutInteractionsInput = {
    create?: XOR<
      RepertoireFAQCreateWithoutInteractionsInput,
      RepertoireFAQUncheckedCreateWithoutInteractionsInput
    >;
    connectOrCreate?: RepertoireFAQCreateOrConnectWithoutInteractionsInput;
    connect?: RepertoireFAQWhereUniqueInput;
  };

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
  };

  export type UtilisateurUpdateOneWithoutInteractionsNestedInput = {
    create?: XOR<
      UtilisateurCreateWithoutInteractionsInput,
      UtilisateurUncheckedCreateWithoutInteractionsInput
    >;
    connectOrCreate?: UtilisateurCreateOrConnectWithoutInteractionsInput;
    upsert?: UtilisateurUpsertWithoutInteractionsInput;
    disconnect?: UtilisateurWhereInput | boolean;
    delete?: UtilisateurWhereInput | boolean;
    connect?: UtilisateurWhereUniqueInput;
    update?: XOR<
      XOR<
        UtilisateurUpdateToOneWithWhereWithoutInteractionsInput,
        UtilisateurUpdateWithoutInteractionsInput
      >,
      UtilisateurUncheckedUpdateWithoutInteractionsInput
    >;
  };

  export type RepertoireFAQUpdateOneWithoutInteractionsNestedInput = {
    create?: XOR<
      RepertoireFAQCreateWithoutInteractionsInput,
      RepertoireFAQUncheckedCreateWithoutInteractionsInput
    >;
    connectOrCreate?: RepertoireFAQCreateOrConnectWithoutInteractionsInput;
    upsert?: RepertoireFAQUpsertWithoutInteractionsInput;
    disconnect?: RepertoireFAQWhereInput | boolean;
    delete?: RepertoireFAQWhereInput | boolean;
    connect?: RepertoireFAQWhereUniqueInput;
    update?: XOR<
      XOR<
        RepertoireFAQUpdateToOneWithWhereWithoutInteractionsInput,
        RepertoireFAQUpdateWithoutInteractionsInput
      >,
      RepertoireFAQUncheckedUpdateWithoutInteractionsInput
    >;
  };

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
  };

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>;
    in?: number[] | ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>;
    lt?: number | IntFieldRefInput<$PrismaModel>;
    lte?: number | IntFieldRefInput<$PrismaModel>;
    gt?: number | IntFieldRefInput<$PrismaModel>;
    gte?: number | IntFieldRefInput<$PrismaModel>;
    not?: NestedIntFilter<$PrismaModel> | number;
  };

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>;
    in?: string[] | ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    contains?: string | StringFieldRefInput<$PrismaModel>;
    startsWith?: string | StringFieldRefInput<$PrismaModel>;
    endsWith?: string | StringFieldRefInput<$PrismaModel>;
    not?: NestedStringFilter<$PrismaModel> | string;
  };

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    contains?: string | StringFieldRefInput<$PrismaModel>;
    startsWith?: string | StringFieldRefInput<$PrismaModel>;
    endsWith?: string | StringFieldRefInput<$PrismaModel>;
    not?: NestedStringNullableFilter<$PrismaModel> | string | null;
  };

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null;
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null;
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null;
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null;
  };

  export type NestedEnumroleFilter<$PrismaModel = never> = {
    equals?: $Enums.role | EnumroleFieldRefInput<$PrismaModel>;
    in?: $Enums.role[] | ListEnumroleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.role[] | ListEnumroleFieldRefInput<$PrismaModel>;
    not?: NestedEnumroleFilter<$PrismaModel> | $Enums.role;
  };

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>;
    in?: number[] | ListIntFieldRefInput<$PrismaModel>;
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel>;
    lt?: number | IntFieldRefInput<$PrismaModel>;
    lte?: number | IntFieldRefInput<$PrismaModel>;
    gt?: number | IntFieldRefInput<$PrismaModel>;
    gte?: number | IntFieldRefInput<$PrismaModel>;
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number;
    _count?: NestedIntFilter<$PrismaModel>;
    _avg?: NestedFloatFilter<$PrismaModel>;
    _sum?: NestedIntFilter<$PrismaModel>;
    _min?: NestedIntFilter<$PrismaModel>;
    _max?: NestedIntFilter<$PrismaModel>;
  };

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>;
    in?: number[] | ListFloatFieldRefInput<$PrismaModel>;
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel>;
    lt?: number | FloatFieldRefInput<$PrismaModel>;
    lte?: number | FloatFieldRefInput<$PrismaModel>;
    gt?: number | FloatFieldRefInput<$PrismaModel>;
    gte?: number | FloatFieldRefInput<$PrismaModel>;
    not?: NestedFloatFilter<$PrismaModel> | number;
  };

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>;
    in?: string[] | ListStringFieldRefInput<$PrismaModel>;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel>;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    contains?: string | StringFieldRefInput<$PrismaModel>;
    startsWith?: string | StringFieldRefInput<$PrismaModel>;
    endsWith?: string | StringFieldRefInput<$PrismaModel>;
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string;
    _count?: NestedIntFilter<$PrismaModel>;
    _min?: NestedStringFilter<$PrismaModel>;
    _max?: NestedStringFilter<$PrismaModel>;
  };

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null;
    in?: string[] | ListStringFieldRefInput<$PrismaModel> | null;
    notIn?: string[] | ListStringFieldRefInput<$PrismaModel> | null;
    lt?: string | StringFieldRefInput<$PrismaModel>;
    lte?: string | StringFieldRefInput<$PrismaModel>;
    gt?: string | StringFieldRefInput<$PrismaModel>;
    gte?: string | StringFieldRefInput<$PrismaModel>;
    contains?: string | StringFieldRefInput<$PrismaModel>;
    startsWith?: string | StringFieldRefInput<$PrismaModel>;
    endsWith?: string | StringFieldRefInput<$PrismaModel>;
    not?:
      | NestedStringNullableWithAggregatesFilter<$PrismaModel>
      | string
      | null;
    _count?: NestedIntNullableFilter<$PrismaModel>;
    _min?: NestedStringNullableFilter<$PrismaModel>;
    _max?: NestedStringNullableFilter<$PrismaModel>;
  };

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | IntFieldRefInput<$PrismaModel>;
    lte?: number | IntFieldRefInput<$PrismaModel>;
    gt?: number | IntFieldRefInput<$PrismaModel>;
    gte?: number | IntFieldRefInput<$PrismaModel>;
    not?: NestedIntNullableFilter<$PrismaModel> | number | null;
  };

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> =
    {
      equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null;
      in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel> | null;
      notIn?:
        | Date[]
        | string[]
        | ListDateTimeFieldRefInput<$PrismaModel>
        | null;
      lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
      lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
      gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
      gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
      not?:
        | NestedDateTimeNullableWithAggregatesFilter<$PrismaModel>
        | Date
        | string
        | null;
      _count?: NestedIntNullableFilter<$PrismaModel>;
      _min?: NestedDateTimeNullableFilter<$PrismaModel>;
      _max?: NestedDateTimeNullableFilter<$PrismaModel>;
    };

  export type NestedEnumroleWithAggregatesFilter<$PrismaModel = never> = {
    equals?: $Enums.role | EnumroleFieldRefInput<$PrismaModel>;
    in?: $Enums.role[] | ListEnumroleFieldRefInput<$PrismaModel>;
    notIn?: $Enums.role[] | ListEnumroleFieldRefInput<$PrismaModel>;
    not?: NestedEnumroleWithAggregatesFilter<$PrismaModel> | $Enums.role;
    _count?: NestedIntFilter<$PrismaModel>;
    _min?: NestedEnumroleFilter<$PrismaModel>;
    _max?: NestedEnumroleFilter<$PrismaModel>;
  };

  export type NestedEnumtype_reponseFilter<$PrismaModel = never> = {
    equals?: $Enums.type_reponse | Enumtype_reponseFieldRefInput<$PrismaModel>;
    in?:
      | $Enums.type_reponse[]
      | ListEnumtype_reponseFieldRefInput<$PrismaModel>;
    notIn?:
      | $Enums.type_reponse[]
      | ListEnumtype_reponseFieldRefInput<$PrismaModel>;
    not?: NestedEnumtype_reponseFilter<$PrismaModel> | $Enums.type_reponse;
  };

  export type NestedEnumtype_reponseWithAggregatesFilter<$PrismaModel = never> =
    {
      equals?:
        | $Enums.type_reponse
        | Enumtype_reponseFieldRefInput<$PrismaModel>;
      in?:
        | $Enums.type_reponse[]
        | ListEnumtype_reponseFieldRefInput<$PrismaModel>;
      notIn?:
        | $Enums.type_reponse[]
        | ListEnumtype_reponseFieldRefInput<$PrismaModel>;
      not?:
        | NestedEnumtype_reponseWithAggregatesFilter<$PrismaModel>
        | $Enums.type_reponse;
      _count?: NestedIntFilter<$PrismaModel>;
      _min?: NestedEnumtype_reponseFilter<$PrismaModel>;
      _max?: NestedEnumtype_reponseFilter<$PrismaModel>;
    };

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string;
  };

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null;
    in?: number[] | ListIntFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | ListIntFieldRefInput<$PrismaModel> | null;
    lt?: number | IntFieldRefInput<$PrismaModel>;
    lte?: number | IntFieldRefInput<$PrismaModel>;
    gt?: number | IntFieldRefInput<$PrismaModel>;
    gte?: number | IntFieldRefInput<$PrismaModel>;
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null;
    _count?: NestedIntNullableFilter<$PrismaModel>;
    _avg?: NestedFloatNullableFilter<$PrismaModel>;
    _sum?: NestedIntNullableFilter<$PrismaModel>;
    _min?: NestedIntNullableFilter<$PrismaModel>;
    _max?: NestedIntNullableFilter<$PrismaModel>;
  };

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null;
    in?: number[] | ListFloatFieldRefInput<$PrismaModel> | null;
    notIn?: number[] | ListFloatFieldRefInput<$PrismaModel> | null;
    lt?: number | FloatFieldRefInput<$PrismaModel>;
    lte?: number | FloatFieldRefInput<$PrismaModel>;
    gt?: number | FloatFieldRefInput<$PrismaModel>;
    gte?: number | FloatFieldRefInput<$PrismaModel>;
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null;
  };

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    in?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    notIn?: Date[] | string[] | ListDateTimeFieldRefInput<$PrismaModel>;
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>;
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string;
    _count?: NestedIntFilter<$PrismaModel>;
    _min?: NestedDateTimeFilter<$PrismaModel>;
    _max?: NestedDateTimeFilter<$PrismaModel>;
  };

  export type RepertoireFAQCreateWithoutModificateurInput = {
    question: string;
    reponse: string;
    categorie: string;
    type_reponse: $Enums.type_reponse;
    interactions?: InteractionCreateNestedManyWithoutFaqInput;
  };

  export type RepertoireFAQUncheckedCreateWithoutModificateurInput = {
    id?: number;
    question: string;
    reponse: string;
    categorie: string;
    type_reponse: $Enums.type_reponse;
    interactions?: InteractionUncheckedCreateNestedManyWithoutFaqInput;
  };

  export type RepertoireFAQCreateOrConnectWithoutModificateurInput = {
    where: RepertoireFAQWhereUniqueInput;
    create: XOR<
      RepertoireFAQCreateWithoutModificateurInput,
      RepertoireFAQUncheckedCreateWithoutModificateurInput
    >;
  };

  export type RepertoireFAQCreateManyModificateurInputEnvelope = {
    data:
      | RepertoireFAQCreateManyModificateurInput
      | RepertoireFAQCreateManyModificateurInput[];
    skipDuplicates?: boolean;
  };

  export type InteractionCreateWithoutUtilisateurInput = {
    question_posee: string;
    reponse_envoyee: string;
    heure_date?: Date | string;
    faq?: RepertoireFAQCreateNestedOneWithoutInteractionsInput;
  };

  export type InteractionUncheckedCreateWithoutUtilisateurInput = {
    id?: number;
    faq_id?: number | null;
    question_posee: string;
    reponse_envoyee: string;
    heure_date?: Date | string;
  };

  export type InteractionCreateOrConnectWithoutUtilisateurInput = {
    where: InteractionWhereUniqueInput;
    create: XOR<
      InteractionCreateWithoutUtilisateurInput,
      InteractionUncheckedCreateWithoutUtilisateurInput
    >;
  };

  export type InteractionCreateManyUtilisateurInputEnvelope = {
    data:
      | InteractionCreateManyUtilisateurInput
      | InteractionCreateManyUtilisateurInput[];
    skipDuplicates?: boolean;
  };

  export type RepertoireFAQUpsertWithWhereUniqueWithoutModificateurInput = {
    where: RepertoireFAQWhereUniqueInput;
    update: XOR<
      RepertoireFAQUpdateWithoutModificateurInput,
      RepertoireFAQUncheckedUpdateWithoutModificateurInput
    >;
    create: XOR<
      RepertoireFAQCreateWithoutModificateurInput,
      RepertoireFAQUncheckedCreateWithoutModificateurInput
    >;
  };

  export type RepertoireFAQUpdateWithWhereUniqueWithoutModificateurInput = {
    where: RepertoireFAQWhereUniqueInput;
    data: XOR<
      RepertoireFAQUpdateWithoutModificateurInput,
      RepertoireFAQUncheckedUpdateWithoutModificateurInput
    >;
  };

  export type RepertoireFAQUpdateManyWithWhereWithoutModificateurInput = {
    where: RepertoireFAQScalarWhereInput;
    data: XOR<
      RepertoireFAQUpdateManyMutationInput,
      RepertoireFAQUncheckedUpdateManyWithoutModificateurInput
    >;
  };

  export type RepertoireFAQScalarWhereInput = {
    AND?: RepertoireFAQScalarWhereInput | RepertoireFAQScalarWhereInput[];
    OR?: RepertoireFAQScalarWhereInput[];
    NOT?: RepertoireFAQScalarWhereInput | RepertoireFAQScalarWhereInput[];
    id?: IntFilter<"RepertoireFAQ"> | number;
    question?: StringFilter<"RepertoireFAQ"> | string;
    reponse?: StringFilter<"RepertoireFAQ"> | string;
    categorie?: StringFilter<"RepertoireFAQ"> | string;
    moderateur_id?: IntFilter<"RepertoireFAQ"> | number;
    type_reponse?:
      | Enumtype_reponseFilter<"RepertoireFAQ">
      | $Enums.type_reponse;
  };

  export type InteractionUpsertWithWhereUniqueWithoutUtilisateurInput = {
    where: InteractionWhereUniqueInput;
    update: XOR<
      InteractionUpdateWithoutUtilisateurInput,
      InteractionUncheckedUpdateWithoutUtilisateurInput
    >;
    create: XOR<
      InteractionCreateWithoutUtilisateurInput,
      InteractionUncheckedCreateWithoutUtilisateurInput
    >;
  };

  export type InteractionUpdateWithWhereUniqueWithoutUtilisateurInput = {
    where: InteractionWhereUniqueInput;
    data: XOR<
      InteractionUpdateWithoutUtilisateurInput,
      InteractionUncheckedUpdateWithoutUtilisateurInput
    >;
  };

  export type InteractionUpdateManyWithWhereWithoutUtilisateurInput = {
    where: InteractionScalarWhereInput;
    data: XOR<
      InteractionUpdateManyMutationInput,
      InteractionUncheckedUpdateManyWithoutUtilisateurInput
    >;
  };

  export type InteractionScalarWhereInput = {
    AND?: InteractionScalarWhereInput | InteractionScalarWhereInput[];
    OR?: InteractionScalarWhereInput[];
    NOT?: InteractionScalarWhereInput | InteractionScalarWhereInput[];
    id?: IntFilter<"Interaction"> | number;
    utilisateur_id?: IntNullableFilter<"Interaction"> | number | null;
    faq_id?: IntNullableFilter<"Interaction"> | number | null;
    question_posee?: StringFilter<"Interaction"> | string;
    reponse_envoyee?: StringFilter<"Interaction"> | string;
    heure_date?: DateTimeFilter<"Interaction"> | Date | string;
  };

  export type UtilisateurCreateWithoutRepertoireFAQInput = {
    nom: string;
    email: string;
    mot_de_passe?: string | null;
    programme?: string | null;
    session?: string | null;
    date_derniere_connexion?: Date | string | null;
    role: $Enums.role;
    interactions?: InteractionCreateNestedManyWithoutUtilisateurInput;
  };

  export type UtilisateurUncheckedCreateWithoutRepertoireFAQInput = {
    id?: number;
    nom: string;
    email: string;
    mot_de_passe?: string | null;
    programme?: string | null;
    session?: string | null;
    date_derniere_connexion?: Date | string | null;
    role: $Enums.role;
    interactions?: InteractionUncheckedCreateNestedManyWithoutUtilisateurInput;
  };

  export type UtilisateurCreateOrConnectWithoutRepertoireFAQInput = {
    where: UtilisateurWhereUniqueInput;
    create: XOR<
      UtilisateurCreateWithoutRepertoireFAQInput,
      UtilisateurUncheckedCreateWithoutRepertoireFAQInput
    >;
  };

  export type InteractionCreateWithoutFaqInput = {
    question_posee: string;
    reponse_envoyee: string;
    heure_date?: Date | string;
    utilisateur?: UtilisateurCreateNestedOneWithoutInteractionsInput;
  };

  export type InteractionUncheckedCreateWithoutFaqInput = {
    id?: number;
    utilisateur_id?: number | null;
    question_posee: string;
    reponse_envoyee: string;
    heure_date?: Date | string;
  };

  export type InteractionCreateOrConnectWithoutFaqInput = {
    where: InteractionWhereUniqueInput;
    create: XOR<
      InteractionCreateWithoutFaqInput,
      InteractionUncheckedCreateWithoutFaqInput
    >;
  };

  export type InteractionCreateManyFaqInputEnvelope = {
    data: InteractionCreateManyFaqInput | InteractionCreateManyFaqInput[];
    skipDuplicates?: boolean;
  };

  export type UtilisateurUpsertWithoutRepertoireFAQInput = {
    update: XOR<
      UtilisateurUpdateWithoutRepertoireFAQInput,
      UtilisateurUncheckedUpdateWithoutRepertoireFAQInput
    >;
    create: XOR<
      UtilisateurCreateWithoutRepertoireFAQInput,
      UtilisateurUncheckedCreateWithoutRepertoireFAQInput
    >;
    where?: UtilisateurWhereInput;
  };

  export type UtilisateurUpdateToOneWithWhereWithoutRepertoireFAQInput = {
    where?: UtilisateurWhereInput;
    data: XOR<
      UtilisateurUpdateWithoutRepertoireFAQInput,
      UtilisateurUncheckedUpdateWithoutRepertoireFAQInput
    >;
  };

  export type UtilisateurUpdateWithoutRepertoireFAQInput = {
    nom?: StringFieldUpdateOperationsInput | string;
    email?: StringFieldUpdateOperationsInput | string;
    mot_de_passe?: NullableStringFieldUpdateOperationsInput | string | null;
    programme?: NullableStringFieldUpdateOperationsInput | string | null;
    session?: NullableStringFieldUpdateOperationsInput | string | null;
    date_derniere_connexion?:
      | NullableDateTimeFieldUpdateOperationsInput
      | Date
      | string
      | null;
    role?: EnumroleFieldUpdateOperationsInput | $Enums.role;
    interactions?: InteractionUpdateManyWithoutUtilisateurNestedInput;
  };

  export type UtilisateurUncheckedUpdateWithoutRepertoireFAQInput = {
    id?: IntFieldUpdateOperationsInput | number;
    nom?: StringFieldUpdateOperationsInput | string;
    email?: StringFieldUpdateOperationsInput | string;
    mot_de_passe?: NullableStringFieldUpdateOperationsInput | string | null;
    programme?: NullableStringFieldUpdateOperationsInput | string | null;
    session?: NullableStringFieldUpdateOperationsInput | string | null;
    date_derniere_connexion?:
      | NullableDateTimeFieldUpdateOperationsInput
      | Date
      | string
      | null;
    role?: EnumroleFieldUpdateOperationsInput | $Enums.role;
    interactions?: InteractionUncheckedUpdateManyWithoutUtilisateurNestedInput;
  };

  export type InteractionUpsertWithWhereUniqueWithoutFaqInput = {
    where: InteractionWhereUniqueInput;
    update: XOR<
      InteractionUpdateWithoutFaqInput,
      InteractionUncheckedUpdateWithoutFaqInput
    >;
    create: XOR<
      InteractionCreateWithoutFaqInput,
      InteractionUncheckedCreateWithoutFaqInput
    >;
  };

  export type InteractionUpdateWithWhereUniqueWithoutFaqInput = {
    where: InteractionWhereUniqueInput;
    data: XOR<
      InteractionUpdateWithoutFaqInput,
      InteractionUncheckedUpdateWithoutFaqInput
    >;
  };

  export type InteractionUpdateManyWithWhereWithoutFaqInput = {
    where: InteractionScalarWhereInput;
    data: XOR<
      InteractionUpdateManyMutationInput,
      InteractionUncheckedUpdateManyWithoutFaqInput
    >;
  };

  export type UtilisateurCreateWithoutInteractionsInput = {
    nom: string;
    email: string;
    mot_de_passe?: string | null;
    programme?: string | null;
    session?: string | null;
    date_derniere_connexion?: Date | string | null;
    role: $Enums.role;
    repertoireFAQ?: RepertoireFAQCreateNestedManyWithoutModificateurInput;
  };

  export type UtilisateurUncheckedCreateWithoutInteractionsInput = {
    id?: number;
    nom: string;
    email: string;
    mot_de_passe?: string | null;
    programme?: string | null;
    session?: string | null;
    date_derniere_connexion?: Date | string | null;
    role: $Enums.role;
    repertoireFAQ?: RepertoireFAQUncheckedCreateNestedManyWithoutModificateurInput;
  };

  export type UtilisateurCreateOrConnectWithoutInteractionsInput = {
    where: UtilisateurWhereUniqueInput;
    create: XOR<
      UtilisateurCreateWithoutInteractionsInput,
      UtilisateurUncheckedCreateWithoutInteractionsInput
    >;
  };

  export type RepertoireFAQCreateWithoutInteractionsInput = {
    question: string;
    reponse: string;
    categorie: string;
    type_reponse: $Enums.type_reponse;
    modificateur: UtilisateurCreateNestedOneWithoutRepertoireFAQInput;
  };

  export type RepertoireFAQUncheckedCreateWithoutInteractionsInput = {
    id?: number;
    question: string;
    reponse: string;
    categorie: string;
    moderateur_id: number;
    type_reponse: $Enums.type_reponse;
  };

  export type RepertoireFAQCreateOrConnectWithoutInteractionsInput = {
    where: RepertoireFAQWhereUniqueInput;
    create: XOR<
      RepertoireFAQCreateWithoutInteractionsInput,
      RepertoireFAQUncheckedCreateWithoutInteractionsInput
    >;
  };

  export type UtilisateurUpsertWithoutInteractionsInput = {
    update: XOR<
      UtilisateurUpdateWithoutInteractionsInput,
      UtilisateurUncheckedUpdateWithoutInteractionsInput
    >;
    create: XOR<
      UtilisateurCreateWithoutInteractionsInput,
      UtilisateurUncheckedCreateWithoutInteractionsInput
    >;
    where?: UtilisateurWhereInput;
  };

  export type UtilisateurUpdateToOneWithWhereWithoutInteractionsInput = {
    where?: UtilisateurWhereInput;
    data: XOR<
      UtilisateurUpdateWithoutInteractionsInput,
      UtilisateurUncheckedUpdateWithoutInteractionsInput
    >;
  };

  export type UtilisateurUpdateWithoutInteractionsInput = {
    nom?: StringFieldUpdateOperationsInput | string;
    email?: StringFieldUpdateOperationsInput | string;
    mot_de_passe?: NullableStringFieldUpdateOperationsInput | string | null;
    programme?: NullableStringFieldUpdateOperationsInput | string | null;
    session?: NullableStringFieldUpdateOperationsInput | string | null;
    date_derniere_connexion?:
      | NullableDateTimeFieldUpdateOperationsInput
      | Date
      | string
      | null;
    role?: EnumroleFieldUpdateOperationsInput | $Enums.role;
    repertoireFAQ?: RepertoireFAQUpdateManyWithoutModificateurNestedInput;
  };

  export type UtilisateurUncheckedUpdateWithoutInteractionsInput = {
    id?: IntFieldUpdateOperationsInput | number;
    nom?: StringFieldUpdateOperationsInput | string;
    email?: StringFieldUpdateOperationsInput | string;
    mot_de_passe?: NullableStringFieldUpdateOperationsInput | string | null;
    programme?: NullableStringFieldUpdateOperationsInput | string | null;
    session?: NullableStringFieldUpdateOperationsInput | string | null;
    date_derniere_connexion?:
      | NullableDateTimeFieldUpdateOperationsInput
      | Date
      | string
      | null;
    role?: EnumroleFieldUpdateOperationsInput | $Enums.role;
    repertoireFAQ?: RepertoireFAQUncheckedUpdateManyWithoutModificateurNestedInput;
  };

  export type RepertoireFAQUpsertWithoutInteractionsInput = {
    update: XOR<
      RepertoireFAQUpdateWithoutInteractionsInput,
      RepertoireFAQUncheckedUpdateWithoutInteractionsInput
    >;
    create: XOR<
      RepertoireFAQCreateWithoutInteractionsInput,
      RepertoireFAQUncheckedCreateWithoutInteractionsInput
    >;
    where?: RepertoireFAQWhereInput;
  };

  export type RepertoireFAQUpdateToOneWithWhereWithoutInteractionsInput = {
    where?: RepertoireFAQWhereInput;
    data: XOR<
      RepertoireFAQUpdateWithoutInteractionsInput,
      RepertoireFAQUncheckedUpdateWithoutInteractionsInput
    >;
  };

  export type RepertoireFAQUpdateWithoutInteractionsInput = {
    question?: StringFieldUpdateOperationsInput | string;
    reponse?: StringFieldUpdateOperationsInput | string;
    categorie?: StringFieldUpdateOperationsInput | string;
    type_reponse?:
      | Enumtype_reponseFieldUpdateOperationsInput
      | $Enums.type_reponse;
    modificateur?: UtilisateurUpdateOneRequiredWithoutRepertoireFAQNestedInput;
  };

  export type RepertoireFAQUncheckedUpdateWithoutInteractionsInput = {
    id?: IntFieldUpdateOperationsInput | number;
    question?: StringFieldUpdateOperationsInput | string;
    reponse?: StringFieldUpdateOperationsInput | string;
    categorie?: StringFieldUpdateOperationsInput | string;
    moderateur_id?: IntFieldUpdateOperationsInput | number;
    type_reponse?:
      | Enumtype_reponseFieldUpdateOperationsInput
      | $Enums.type_reponse;
  };

  export type RepertoireFAQCreateManyModificateurInput = {
    id?: number;
    question: string;
    reponse: string;
    categorie: string;
    type_reponse: $Enums.type_reponse;
  };

  export type InteractionCreateManyUtilisateurInput = {
    id?: number;
    faq_id?: number | null;
    question_posee: string;
    reponse_envoyee: string;
    heure_date?: Date | string;
  };

  export type RepertoireFAQUpdateWithoutModificateurInput = {
    question?: StringFieldUpdateOperationsInput | string;
    reponse?: StringFieldUpdateOperationsInput | string;
    categorie?: StringFieldUpdateOperationsInput | string;
    type_reponse?:
      | Enumtype_reponseFieldUpdateOperationsInput
      | $Enums.type_reponse;
    interactions?: InteractionUpdateManyWithoutFaqNestedInput;
  };

  export type RepertoireFAQUncheckedUpdateWithoutModificateurInput = {
    id?: IntFieldUpdateOperationsInput | number;
    question?: StringFieldUpdateOperationsInput | string;
    reponse?: StringFieldUpdateOperationsInput | string;
    categorie?: StringFieldUpdateOperationsInput | string;
    type_reponse?:
      | Enumtype_reponseFieldUpdateOperationsInput
      | $Enums.type_reponse;
    interactions?: InteractionUncheckedUpdateManyWithoutFaqNestedInput;
  };

  export type RepertoireFAQUncheckedUpdateManyWithoutModificateurInput = {
    id?: IntFieldUpdateOperationsInput | number;
    question?: StringFieldUpdateOperationsInput | string;
    reponse?: StringFieldUpdateOperationsInput | string;
    categorie?: StringFieldUpdateOperationsInput | string;
    type_reponse?:
      | Enumtype_reponseFieldUpdateOperationsInput
      | $Enums.type_reponse;
  };

  export type InteractionUpdateWithoutUtilisateurInput = {
    question_posee?: StringFieldUpdateOperationsInput | string;
    reponse_envoyee?: StringFieldUpdateOperationsInput | string;
    heure_date?: DateTimeFieldUpdateOperationsInput | Date | string;
    faq?: RepertoireFAQUpdateOneWithoutInteractionsNestedInput;
  };

  export type InteractionUncheckedUpdateWithoutUtilisateurInput = {
    id?: IntFieldUpdateOperationsInput | number;
    faq_id?: NullableIntFieldUpdateOperationsInput | number | null;
    question_posee?: StringFieldUpdateOperationsInput | string;
    reponse_envoyee?: StringFieldUpdateOperationsInput | string;
    heure_date?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type InteractionUncheckedUpdateManyWithoutUtilisateurInput = {
    id?: IntFieldUpdateOperationsInput | number;
    faq_id?: NullableIntFieldUpdateOperationsInput | number | null;
    question_posee?: StringFieldUpdateOperationsInput | string;
    reponse_envoyee?: StringFieldUpdateOperationsInput | string;
    heure_date?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type InteractionCreateManyFaqInput = {
    id?: number;
    utilisateur_id?: number | null;
    question_posee: string;
    reponse_envoyee: string;
    heure_date?: Date | string;
  };

  export type InteractionUpdateWithoutFaqInput = {
    question_posee?: StringFieldUpdateOperationsInput | string;
    reponse_envoyee?: StringFieldUpdateOperationsInput | string;
    heure_date?: DateTimeFieldUpdateOperationsInput | Date | string;
    utilisateur?: UtilisateurUpdateOneWithoutInteractionsNestedInput;
  };

  export type InteractionUncheckedUpdateWithoutFaqInput = {
    id?: IntFieldUpdateOperationsInput | number;
    utilisateur_id?: NullableIntFieldUpdateOperationsInput | number | null;
    question_posee?: StringFieldUpdateOperationsInput | string;
    reponse_envoyee?: StringFieldUpdateOperationsInput | string;
    heure_date?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  export type InteractionUncheckedUpdateManyWithoutFaqInput = {
    id?: IntFieldUpdateOperationsInput | number;
    utilisateur_id?: NullableIntFieldUpdateOperationsInput | number | null;
    question_posee?: StringFieldUpdateOperationsInput | string;
    reponse_envoyee?: StringFieldUpdateOperationsInput | string;
    heure_date?: DateTimeFieldUpdateOperationsInput | Date | string;
  };

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number;
  };

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF;
}
