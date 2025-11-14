import {
  pgTable,
  serial,
  text,
  varchar,
  integer,
  real,
  timestamp,
  uniqueIndex,
  boolean
} from 'drizzle-orm/pg-core';

export const productsTable = pgTable(
  'products_table',
  {
    id: serial('id').primaryKey(),
    user_id: text('user_id').notNull(),
    photo_url: text('photo_url').notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    description: text('description').notNull(),
    created_at: timestamp('created_at', { mode: 'string' })
      .defaultNow()
      .notNull(),
    price: real('price').notNull(),
    category: text('category').notNull(),
    updated_at: timestamp('updated_at', { mode: 'string' })
      .defaultNow()
      .notNull()
  },
  (table) => ({
    name_user_idx: uniqueIndex('name_user_idx').on(table.name, table.user_id)
  })
);

export const htsCodesTable = pgTable('hts_codes', {
  hts_code: text('hts_code').primaryKey(),

  user_id: text('user_id'),

  hts_category: text('hts_category'),
  min_value: real('min_value'),
  max_value: real('max_value'),
  type: text('type'),
  duty: real('duty'),
  cost_group: text('cost_group'),
  hts_product_subtype: text('hts_product_subtype'),
  fixed_duty_per_piece: real('fixed_duty_per_piece'),
  notes: text('notes')
});

export const inlandParametersTable = pgTable('inland_parameters', {
  id: serial('id').primaryKey(),
  inland_type: text('inland_type'),
  port: text('port'),
  country: text('country'),

  start_date: timestamp('start_date', { mode: 'string' }),
  end_date: timestamp('end_date', { mode: 'string' }).default(
    '2100-01-01T00:00:00Z'
  ),

  zip_code: integer('zip_code'),
  value: real('value'),
  cost_group: text('cost_group'),
  user: text('user')
});

export const vendorPortsTable = pgTable('vendor_ports', {
  id: serial('id').primaryKey(),
  user_id: text('user_id'),

  vendor: text('vendor').notNull(),
  country: text('country').notNull(),
  port: text('port').notNull(),
  main_port: boolean('main_port')
});

export type Product = typeof productsTable.$inferSelect;
export type NewProduct = typeof productsTable.$inferInsert;

export type HTSCode = typeof htsCodesTable.$inferSelect;
export type NewHTSCode = typeof htsCodesTable.$inferInsert;

export type InlandParameter = typeof inlandParametersTable.$inferSelect;
export type NewInlandParameter = typeof inlandParametersTable.$inferInsert;

export type VendorPort = typeof vendorPortsTable.$inferSelect;
export type NewVendorPort = typeof vendorPortsTable.$inferInsert;
