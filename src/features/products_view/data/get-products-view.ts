'use server';

import db from '@/db';
import { productViewTable } from '@/db/schema';
import {
  getProductsViewSchema,
  GetProductsViewSchema
} from './get-products-view-schema';
import { ProductsViewTable } from '@/db/schema';
import { ValidationError } from '@/lib/errors';
import {
  eq,
  like,
  and,
  or,
  asc,
  desc,
  SQL,
  count,
  inArray,
  gt
} from 'drizzle-orm';

export async function getProductsView(input: GetProductsViewSchema): Promise<{
  products: ProductsViewTable[];
  totalCount: number;
}> {
  const result = getProductsViewSchema.safeParse(input);
  if (!result.success) {
    throw new ValidationError(JSON.stringify(result.error));
  }

  const parsedInput = result.data;
  const page = parsedInput.page || 1;
  const limit = parsedInput.limit || 10;
  const offset = (page - 1) * limit;

  const conditions = [];

  // Validaciones para categoría Stock
  if (parsedInput.stock === true || parsedInput.stock === 'true') {
    conditions.push(gt(productViewTable.inventory_today, 0));
  }

  // Validaciones para categoría Vendor
  if (parsedInput.vendor) {
    const vendors = parsedInput.vendor.split(',').filter(Boolean);
    if (vendors.length > 0) {
      conditions.push(
        or(...vendors.map((v) => eq(productViewTable.vendor, v.trim())))
      );
    }
  }

  // Validaciones para categoría Vendor
  if (parsedInput.brand_name) {
    const brands = parsedInput.brand_name.split(',').filter(Boolean);
    if (brands.length > 0) {
      conditions.push(
        or(...brands.map((v) => eq(productViewTable.brand_name, v.trim())))
      );
    }
  }

  // Validaciones para categoría Categories
  if (parsedInput.category) {
    const categories = parsedInput.category.split(',').filter(Boolean);
    if (categories.length > 0) {
      conditions.push(
        or(...categories.map((v) => eq(productViewTable.category, v.trim())))
      );
    }
  }

  // Validaciones para categoría Consumer Uses
  if (parsedInput.consumer_use) {
    const consumer_uses = parsedInput.consumer_use.split(',').filter(Boolean);
    if (consumer_uses.length > 0) {
      conditions.push(
        or(
          ...consumer_uses.map((v) =>
            eq(productViewTable.consumer_use, v.trim())
          )
        )
      );
    }
  }

  // Validaciones para categoría Product Collection
  if (parsedInput.product_collection) {
    const product_collections = parsedInput.product_collection
      .split(',')
      .filter(Boolean);
    if (product_collections.length > 0) {
      conditions.push(
        or(
          ...product_collections.map((v) =>
            eq(productViewTable.product_collection, v.trim())
          )
        )
      );
    }
  }

  // Validaciones para categoría Raw Material
  if (parsedInput.raw_material) {
    const raw_materials = parsedInput.raw_material.split(',').filter(Boolean);
    if (raw_materials.length > 0) {
      conditions.push(
        or(
          ...raw_materials.map((v) =>
            eq(productViewTable.raw_material, v.trim())
          )
        )
      );
    }
  }

  // Validaciones para categoría Season
  if (parsedInput.season) {
    const seasons = parsedInput.season.split(',').filter(Boolean);
    if (seasons.length > 0) {
      conditions.push(
        or(...seasons.map((v) => eq(productViewTable.season, v.trim())))
      );
    }
  }

  // Validaciones para categoría Set Collection
  if (parsedInput.set_collection) {
    const set_collections = parsedInput.set_collection
      .split(',')
      .filter(Boolean);
    if (set_collections.length > 0) {
      conditions.push(
        or(
          ...set_collections.map((v) =>
            eq(productViewTable.set_collection, v.trim())
          )
        )
      );
    }
  }

  // Validaciones para categoría Status
  if (parsedInput.status) {
    const statuses = parsedInput.status.split(',').filter(Boolean);
    if (statuses.length > 0) {
      conditions.push(
        or(...statuses.map((v) => eq(productViewTable.status, v.trim())))
      );
    }
  }

  if (parsedInput.search) {
    conditions.push(
      or(
        /* AÑADIR LOS VALORES REALES por los que se quiera buscar */
        like(productViewTable.hts_code, `\%${parsedInput.search}\%`),
        like(productViewTable.hemicode, `\%${parsedInput.search}\%`),
        like(productViewTable.vendor, `\%${parsedInput.search}\%`),
        like(productViewTable.brand_name, `\%${parsedInput.search}\%`),
        like(productViewTable.category, `\%${parsedInput.search}\%`)
      )
    );
  }

  if (parsedInput.category) {
    const categories = parsedInput.category.split(',').filter(Boolean);
    if (categories.length > 0) {
      conditions.push(
        or(
          ...categories.map((cat) => eq(productViewTable.category, cat.trim()))
        )
      );
    }
  }

  if (parsedInput.ids && parsedInput.ids.length > 0) {
    conditions.push(inArray(productViewTable.tech_sku_id, parsedInput.ids));
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

  /* AÑADIR TODAS LAS CATEGORIZACIONES ACÁ */
  const columnMap: Record<string, any> = {
    id: productViewTable.tech_sku_id,
    name: productViewTable.hts_code,
    description: productViewTable.description,

    stock: productViewTable.inventory_today,
    vendor: productViewTable.vendor,
    brand_name: productViewTable.brand_name
  };

  const orderByClause: SQL[] = [];
  if (parsedInput.sortBy) {
    const column = columnMap[parsedInput.sortBy];

    if (column) {
      const isDesc = parsedInput.sortDirection === 'desc';
      orderByClause.push(isDesc ? desc(column) : asc(column));
    }
  }

  let query;
  if (parsedInput.columns && parsedInput.columns.length > 0) {
    const selectColumns: Record<string, any> = {
      id: productViewTable.tech_sku_id
    };

    parsedInput.columns.forEach((col) => {
      if (columnMap[col]) selectColumns[col] = columnMap[col];
    });
    query = db.select(selectColumns);
  } else {
    query = db.select();
  }

  const filteredProducts = await query
    .from(productViewTable)
    .where(whereClause)
    .orderBy(
      ...(orderByClause.length > 0
        ? orderByClause
        : [asc(productViewTable.tech_sku_id)])
    )
    .limit(limit)
    .offset(offset);

  const [{ count: totalCount }] = await db
    .select({ count: count() })
    .from(productViewTable)
    .where(whereClause);

  return {
    products: filteredProducts as ProductsViewTable[],
    totalCount
  };
}
