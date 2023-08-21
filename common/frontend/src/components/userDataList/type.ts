export type HeaderCol<T> = {
  'key': T,
  'name': string,
  'canSort': boolean,
  'isAsc'?: boolean
}

export type ListerItem<T extends string> = {
  [key in T]: any
}