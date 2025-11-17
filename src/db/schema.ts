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

/* PRODUCTS */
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

/* HTS CODES */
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

/* INLAND PARAMETERS */
export const inlandParametersTable = pgTable('inland_parameters', {
  id: serial('id').primaryKey(),

  // Composicion de PK
  inland_type: text('inland_type'),
  port: text('port'),
  country: text('country'),

  zip_code: integer('zip_code'),
  value: real('value'),
  cost_group: text('cost_group'),
  user: text('user'),

  start_date: timestamp('start_date', { mode: 'string' }),
  end_date: timestamp('end_date', { mode: 'string' }).default(
    '2100-01-01T00:00:00Z'
  )
});

/* OCEAN FREIGHT TABLE */
export const oceanFreightTable = pgTable('ocean_freight', {
  id: serial('id').primaryKey(),

  // Composicion de PK
  origin_port: text('origin_port'),
  origin_country: text('origin_country'),
  destination_port: text('destination_port'),
  destination_country: text('destination_country'),
  container_type: text('container_type'),

  value: real('value'),
  cost_group: text('cost_group'),
  user: text('user'),

  start_date: timestamp('start_date', { mode: 'string' }),
  end_date: timestamp('end_date', { mode: 'string' }).default(
    '2100-01-01T00:00:00Z'
  )
});

/* GROUND FREIGHT TABLE */
export const groundFreightTable = pgTable('ground_freight', {
  id: serial('id').primaryKey(),

  // Composición de PK
  vendor: text('vendor'),
  factory_name: text('factory_name'),
  origin_country: text('origin_country'),
  destination_country: text('destination_country'),
  destination_warehouse: text('destination_warehouse'),
  container_type: text('container_type'),

  cost_detail: text('cost_detail'),
  value: real('value'),
  cost_group: text('cost_group'),
  user: text('user'),

  start_date: timestamp('start_date', { mode: 'string' }),
  end_date: timestamp('end_date', { mode: 'string' }).default(
    '2100-01-01T00:00:00Z'
  )
});

/* TARIFF PARAMETERS TABLE */
export const tariffParametersTable = pgTable('tariff_parameters', {
  id: serial('id').primaryKey(),

  // Composición de PK
  origin_country: text('origin_country'),
  destination_country: text('destination_country'),

  value: real('value'),
  cost_group: text('cost_group'),
  duty_dependent: boolean('duty_dependent'),
  user: text('user'),

  start_date: timestamp('start_date', { mode: 'string' }),
  end_date: timestamp('end_date', { mode: 'string' }).default(
    '2100-01-01T00:00:00Z'
  )
});

/* VENDOR PORTS */
export const vendorPortsTable = pgTable('vendor_ports', {
  id: serial('id').primaryKey(),
  user_id: text('user_id'),

  vendor: text('vendor').notNull(),
  country: text('country').notNull(),
  port: text('port').notNull(),
  main_port: boolean('main_port')
});

/* PORT COST TABLE */
export const portCostTable = pgTable('port_cost', {
  id: serial('id').primaryKey(),

  // PK
  logistic_cost: text('logistic_cost'),

  value: real('value'),
  cost_group: text('cost_group'),
  user: text('user'),

  start_date: timestamp('start_date', { mode: 'string' }),
  end_date: timestamp('end_date', { mode: 'string' }).default(
    '2100-01-01T00:00:00Z'
  )
});

/* INCOTERM COST GROUP */
export const incotermCostGroupTable = pgTable('incoterm_cost_group', {
  id: serial('id').primaryKey(),
  cost_group: text('cost_group').notNull(),
  vendor: text('vendor').notNull(),
  country: text('country').notNull(),
  incoterm: text('incoterm').notNull()
});

/* TARIFF HTS EXCEPTIONS TABLE */
export const tariffHTSExceptionsTable = pgTable('hts_exceptions', {
  id: serial('id').primaryKey(),

  // Composición de PK
  hts_code: text('hts_code'),
  origin_country: text('origin_country'),
  destination_country: text('destination_country'),

  special_tariff_value: real('special_tariff_value'),
  cost_group: text('cost_group'),
  user: text('user'),

  start_date: timestamp('start_date', { mode: 'string' }),
  end_date: timestamp('end_date', { mode: 'string' }).default(
    '2100-01-01T00:00:00Z'
  )
});

// Exports
export type Product = typeof productsTable.$inferSelect;
export type NewProduct = typeof productsTable.$inferInsert;

export type HTSCode = typeof htsCodesTable.$inferSelect;
export type NewHTSCode = typeof htsCodesTable.$inferInsert;

export type InlandParameter = typeof inlandParametersTable.$inferSelect;
export type NewInlandParameter = typeof inlandParametersTable.$inferInsert;

export type TariffParameters = typeof tariffParametersTable.$inferSelect;
export type NewTariffParameters = typeof tariffParametersTable.$inferInsert;

export type OceanFreight = typeof oceanFreightTable.$inferSelect;
export type NewOceanFreight = typeof oceanFreightTable.$inferInsert;

export type GroundFreight = typeof groundFreightTable.$inferSelect;
export type NewGroundFreight = typeof groundFreightTable.$inferInsert;

export type VendorPort = typeof vendorPortsTable.$inferSelect;
export type NewVendorPort = typeof vendorPortsTable.$inferInsert;

export type PortCost = typeof portCostTable.$inferSelect;
export type NewPortCost = typeof portCostTable.$inferInsert;

export type IncotermCostGroup = typeof incotermCostGroupTable.$inferSelect;
export type NewIncotermCostGroup = typeof incotermCostGroupTable.$inferInsert;

export type TariffHTSExceptionsTable =
  typeof tariffHTSExceptionsTable.$inferSelect;
export type NewTariffHTSExceptionsTable =
  typeof tariffHTSExceptionsTable.$inferInsert;
