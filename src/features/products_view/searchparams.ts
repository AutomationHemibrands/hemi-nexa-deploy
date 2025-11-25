import {
  createSearchParamsCache,
  createSerializer,
  parseAsInteger,
  parseAsString,
  parseAsStringEnum
} from 'nuqs/server';

export const productsViewSearchParams = {
  page: parseAsInteger.withDefault(1),
  perPage: parseAsInteger.withDefault(10),
  name: parseAsString,

  category: parseAsString,

  stock: parseAsString,
  vendor: parseAsString,

  area: parseAsString,
  subArea: parseAsString,

  sortBy: parseAsString,
  sortDirection: parseAsStringEnum(['asc', 'desc'])
};

export const productsViewSearchParamsCache = createSearchParamsCache(
  productsViewSearchParams
);
export const serializeProductsViewParams = createSerializer(
  productsViewSearchParams
);
