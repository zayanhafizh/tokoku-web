export type PaginatedQueryString<T = {}> = T & {
  page?: number;
  perPage?: number;
};

export type Enumerable<T> = T | Array<T>;

export type QueryMode = "default" | "insensitive";

export type SortOrder = "asc" | "desc";

export type NullsOrder = "first" | "last";

export type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

export type XOR<T, U> = T extends object
  ? U extends object
    ? (Without<T, U> & U) | (Without<U, T> & T)
    : U
  : T;

export type WhereInput<T> = T & {
  AND?: Enumerable<T>;
  OR?: Enumerable<T>;
  NOT?: Enumerable<T>;
};

export type BaseRelationFilter<T> = {
  is?: WhereInput<T> | null;
  isNot?: WhereInput<T> | null;
};

export type RelationFilter<T> = XOR<BaseRelationFilter<T>, T>;

export type ListRelationFilter<T> = {
  every?: WhereInput<T> | null;
  some?: WhereInput<T> | null;
  none?: WhereInput<T> | null;
};

export type SortOrderInput = {
  sort: SortOrder;
  nulls?: NullsOrder;
};

export type WhereAndOrderByPaginatedQueryString<TWhere, TOrderBy> = PaginatedQueryString<
  TWhere & {
    orderBy?: TOrderBy[];
  }
>;

export type WithLogicalOperators<T> = T & {
  AND?: Enumerable<T>;
  OR?: Enumerable<T>;
  NOT?: T;
};

export type ArrayQuery<T = string> = T | Array<T> | { in?: Array<T>; notIn?: Array<T> };

export type ComparableQuery<T = string> =
  | T
  | Array<T>
  | {
      gte?: T;
      lte?: T;
      in?: Array<T>;
      equals?: T;
      not?: T;
      notIn?: Array<T>;
    };

export type StringFilter =
  | string
  | {
      equals?: string;
      in?: Enumerable<string>;
      notIn?: Enumerable<string>;
      lt?: string;
      lte?: string;
      gt?: string;
      gte?: string;
      contains?: string;
      startsWith?: string;
      endsWith?: string;
      mode?: QueryMode;
      not?: NestedStringFilter | string;
    };

export type NestedStringFilter = {
  equals?: string;
  in?: Enumerable<string>;
  notIn?: Enumerable<string>;
  lt?: string;
  lte?: string;
  gt?: string;
  gte?: string;
  contains?: string;
  startsWith?: string;
  endsWith?: string;
  not?: NestedStringFilter | string;
};

export type NestedBoolFilter = {
  equals?: boolean;
  not?: NestedBoolFilter | boolean;
};

export type BoolFilter =
  | boolean
  | {
      equals?: boolean;
      not?: NestedBoolFilter | boolean;
    };

export type NestedIntFilter = {
  equals?: number;
  in?: Enumerable<number> | number;
  notIn?: Enumerable<number> | number;
  lt?: number;
  lte?: number;
  gt?: number;
  gte?: number;
  not?: NestedIntFilter | number;
};

export type IntFilter =
  | number
  | {
      equals?: number;
      in?: Enumerable<number> | number;
      notIn?: Enumerable<number> | number;
      lt?: number;
      lte?: number;
      gt?: number;
      gte?: number;
      not?: NestedIntFilter | number;
    };

export type NestedEnumFilter<T> = {
  equals?: T;
  in?: Enumerable<T>;
  notIn?: Enumerable<T>;
  not?: NestedEnumFilter<T> | T;
};

export type EnumFilter<T> =
  | T
  | {
      equals?: T;
      in?: Enumerable<T>;
      notIn?: Enumerable<T>;
      not?: NestedEnumFilter<T> | T;
    };

export type EnumListFilter<T> =
  | T
  | {
      has?: T;
      hasEvery?: Enumerable<T>;
      hasSome?: Enumerable<T>;
      isEmpty?: boolean;
      equals?: Enumerable<T>;
    }

export type DateTimeFilter =
  | Date
  | string
  | {
      equals?: Date | string;
      in?: Enumerable<Date> | Enumerable<string> | Date | string;
      notIn?: Enumerable<Date> | Enumerable<string> | Date | string;
      lt?: Date | string;
      lte?: Date | string;
      gt?: Date | string;
      gte?: Date | string;
      not?: NestedDateTimeFilter | Date | string;
    };

export type NestedDateTimeFilter = {
  equals?: Date | string;
  in?: Enumerable<Date> | Enumerable<string> | Date | string;
  notIn?: Enumerable<Date> | Enumerable<string> | Date | string;
  lt?: Date | string;
  lte?: Date | string;
  gt?: Date | string;
  gte?: Date | string;
  not?: NestedDateTimeFilter | Date | string;
};

export type NestedStringNullableFilter = {
  equals?: string | null;
  in?: Enumerable<string> | string | null;
  notIn?: Enumerable<string> | string | null;
  lt?: string;
  lte?: string;
  gt?: string;
  gte?: string;
  contains?: string;
  startsWith?: string;
  endsWith?: string;
  not?: NestedStringNullableFilter | string | null;
};

export type StringNullableFilter =
  | string
  | null
  | {
      equals?: string | null;
      in?: Enumerable<string> | string | null;
      notIn?: Enumerable<string> | string | null;
      lt?: string;
      lte?: string;
      gt?: string;
      gte?: string;
      contains?: string;
      startsWith?: string;
      endsWith?: string;
      mode?: QueryMode;
      not?: NestedStringNullableFilter | string | null;
    };

export type NestedUuidFilter = {
  equals?: string;
  in?: Enumerable<string> | string;
  notIn?: Enumerable<string> | string;
  lt?: string;
  lte?: string;
  gt?: string;
  gte?: string;
  not?: NestedUuidFilter | string;
};

export type UuidFilter =
  | string
  | {
      equals?: string;
      in?: Enumerable<string> | string;
      notIn?: Enumerable<string> | string;
      lt?: string;
      lte?: string;
      gt?: string;
      gte?: string;
      mode?: QueryMode;
      not?: NestedUuidFilter | string;
    };

export type NestedFloatFilter = {
  equals?: number;
  in?: Enumerable<number> | number;
  notIn?: Enumerable<number> | number;
  lt?: number;
  lte?: number;
  gt?: number;
  gte?: number;
  not?: NestedFloatFilter | number;
};

export type FloatFilter =
  | number
  | {
      equals?: number;
      in?: Enumerable<number> | number;
      notIn?: Enumerable<number> | number;
      lt?: number;
      lte?: number;
      gt?: number;
      gte?: number;
      not?: NestedFloatFilter | number;
    };

export type NestedFloatNullableFilter = {
  equals?: number | null;
  in?: Enumerable<number> | number | null;
  notIn?: Enumerable<number> | number | null;
  lt?: number;
  lte?: number;
  gt?: number;
  gte?: number;
  not?: NestedFloatNullableFilter | number | null;
};

export type FloatNullableFilter =
  | number
  | null
  | {
      equals?: number | null;
      in?: Enumerable<number> | number | null;
      notIn?: Enumerable<number> | number | null;
      lt?: number;
      lte?: number;
      gt?: number;
      gte?: number;
      not?: NestedFloatNullableFilter | number | null;
    };

export type NestedUuidNullableFilter = {
  equals?: string | null;
  in?: Enumerable<string> | string | null;
  notIn?: Enumerable<string> | string | null;
  lt?: string;
  lte?: string;
  gt?: string;
  gte?: string;
  not?: NestedUuidNullableFilter | string | null;
};

export type UuidNullableFilter =
  | string
  | null
  | {
      equals?: string | null;
      in?: Enumerable<string> | string | null;
      notIn?: Enumerable<string> | string | null;
      lt?: string;
      lte?: string;
      gt?: string;
      gte?: string;
      mode?: QueryMode;
      not?: NestedUuidNullableFilter | string | null;
    };

export type NestedDateTimeNullableFilter = {
  equals?: Date | string | null;
  in?: Enumerable<Date> | Enumerable<string> | Date | string | null;
  notIn?: Enumerable<Date> | Enumerable<string> | Date | string | null;
  lt?: Date | string;
  lte?: Date | string;
  gt?: Date | string;
  gte?: Date | string;
  not?: NestedDateTimeNullableFilter | Date | string | null;
};

export type DateTimeNullableFilter =
  | Date
  | string
  | null
  | {
      equals?: Date | string | null;
      in?: Enumerable<Date> | Enumerable<string> | Date | string | null;
      notIn?: Enumerable<Date> | Enumerable<string> | Date | string | null;
      lt?: Date | string;
      lte?: Date | string;
      gt?: Date | string;
      gte?: Date | string;
      not?: NestedDateTimeNullableFilter | Date | string | null;
    };
