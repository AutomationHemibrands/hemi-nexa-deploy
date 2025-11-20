import {
  pgTable,
  serial,
  text,
  real,
  timestamp,
  unique,
  integer,
  boolean
} from 'drizzle-orm/pg-core';

/* PRODUCTS */
export const productsTable = pgTable(
  'products_table',
  {
    id: serial('id').primaryKey(),
    user_id: text('user_id').notNull(),
    photo_url: text('photo_url').notNull(),
    name: text('name').notNull(),
    description: text('description').notNull(),
    created_at: timestamp('created_at').notNull().defaultNow(),
    price: real('price').notNull(),
    category: text('category').notNull(),
    updated_at: timestamp('updated_at').notNull().defaultNow()
  },
  (table) => [unique('name_user_idx').on(table.name, table.user_id)]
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
export const inlandParametersTable = pgTable(
  'inland_parameters',
  {
    id: serial('id').primaryKey(),

    // PK
    inland_type: text('inland_type').notNull(),
    port: text('port').notNull(),
    country: text('country').notNull(),

    zip_code: integer('zip_code'),
    value: real('value'),
    cost_group: text('cost_group'),
    user: text('user'),

    start_date: timestamp('start_date', { mode: 'string' }),
    end_date: timestamp('end_date', { mode: 'string' }).default(
      '2100-01-01T00:00:00Z'
    )
  },
  (table) => [
    unique('inland_pk').on(
      table.inland_type,
      table.port,
      table.country,
      table.start_date,
      table.end_date
    )
  ]
);

/* OCEAN FREIGHT TABLE */
export const oceanFreightTable = pgTable(
  'ocean_freight',
  {
    id: serial('id').primaryKey(),

    // PK
    origin_port: text('origin_port').notNull(),
    origin_country: text('origin_country').notNull(),
    destination_port: text('destination_port').notNull(),
    destination_country: text('destination_country').notNull(),
    container_type: text('container_type').notNull(),

    value: real('value'),
    cost_group: text('cost_group'),
    user: text('user'),

    start_date: timestamp('start_date', { mode: 'string' }),
    end_date: timestamp('end_date', { mode: 'string' }).default(
      '2100-01-01T00:00:00Z'
    )
  },
  (table) => [
    unique('ocean_freight_pk').on(
      table.origin_port,
      table.origin_country,
      table.destination_port,
      table.destination_country,
      table.container_type,
      table.start_date,
      table.end_date
    )
  ]
);

/* GROUND FREIGHT TABLE */
export const groundFreightTable = pgTable(
  'ground_freight',
  {
    id: serial('id').primaryKey(),

    // PK
    vendor: text('vendor').notNull(),
    factory_name: text('factory_name').notNull(),
    origin_country: text('origin_country').notNull(),
    destination_country: text('destination_country').notNull(),
    destination_warehouse: text('destination_warehouse').notNull(),
    container_type: text('container_type').notNull(),

    cost_detail: text('cost_detail'),
    value: real('value'),
    cost_group: text('cost_group'),
    user: text('user'),

    start_date: timestamp('start_date', { mode: 'string' }),
    end_date: timestamp('end_date', { mode: 'string' }).default(
      '2100-01-01T00:00:00Z'
    )
  },
  (table) => [
    unique('ground_freight_pk').on(
      table.vendor,
      table.factory_name,
      table.origin_country,
      table.destination_country,
      table.destination_warehouse,
      table.container_type,
      table.start_date,
      table.end_date
    )
  ]
);

/* TARIFF PARAMETERS TABLE */
export const tariffParametersTable = pgTable(
  'tariff_parameters',
  {
    id: serial('id').primaryKey(),

    // PK
    origin_country: text('origin_country').notNull(),
    destination_country: text('destination_country').notNull(),

    value: real('value'),
    cost_group: text('cost_group'),
    duty_dependent: boolean('duty_dependent'),
    user: text('user'),

    start_date: timestamp('start_date', { mode: 'string' }),
    end_date: timestamp('end_date', { mode: 'string' }).default(
      '2100-01-01T00:00:00Z'
    )
  },
  (table) => [
    unique('tariff_parameters_pk').on(
      table.origin_country,
      table.destination_country,
      table.start_date,
      table.end_date
    )
  ]
);

/* VENDOR PORTS */
export const vendorPortsTable = pgTable(
  'vendor_ports',
  {
    id: serial('id').primaryKey(),

    // PK
    vendor: text('vendor').notNull(),
    country: text('country').notNull(),
    port: text('port').notNull(),

    main_port: boolean('main_port'),
    user_id: text('user_id')
  },
  (table) => [
    unique('vendor_port_pk').on(table.vendor, table.country, table.port)
  ]
);

/* PORT COST TABLE */
export const portCostTable = pgTable(
  'port_cost',
  {
    id: serial('id').primaryKey(),

    // PK
    logistic_cost: text('logistic_cost').notNull(),

    value: real('value'),
    cost_group: text('cost_group'),
    user: text('user'),

    start_date: timestamp('start_date', { mode: 'string' }),
    end_date: timestamp('end_date', { mode: 'string' }).default(
      '2100-01-01T00:00:00Z'
    )
  },
  (table) => [
    unique('port_cost_pk').on(
      table.logistic_cost,
      table.start_date,
      table.end_date
    )
  ]
);

/* INCOTERM COST GROUP */
export const incotermCostGroupTable = pgTable(
  'incoterm_cost_group',
  {
    id: serial('id').primaryKey(),

    // PK
    cost_group: text('cost_group').notNull(),
    vendor: text('vendor').notNull(),
    country: text('country').notNull(),
    incoterm: text('incoterm').notNull()
  },
  (table) => [
    unique('incoterm_cost_group_pk').on(
      table.cost_group,
      table.vendor,
      table.country,
      table.incoterm
    )
  ]
);

/* TARIFF HTS EXCEPTIONS TABLE */
export const tariffHTSExceptionsTable = pgTable(
  'hts_exceptions',
  {
    id: serial('id').primaryKey(),

    // PK
    hts_code: text('hts_code').notNull(),
    origin_country: text('origin_country').notNull(),
    destination_country: text('destination_country').notNull(),

    special_tariff_value: real('special_tariff_value'),
    cost_group: text('cost_group'),
    user: text('user'),

    start_date: timestamp('start_date', { mode: 'string' }),
    end_date: timestamp('end_date', { mode: 'string' }).default(
      '2100-01-01T00:00:00Z'
    )
  },
  (table) => [
    unique('hts_exceptions_pk').on(
      table.hts_code,
      table.origin_country,
      table.destination_country,
      table.start_date,
      table.end_date
    )
  ]
);

/* DUTIES COMMERCIAL AGREEMENTS */
export const dutiesCommercialAgreementsTable = pgTable(
  'duties_commercial_agreements',
  {
    id: serial('id').primaryKey(),

    // PK
    origin_country: text('origin_country').notNull(),
    destination_country: text('destination_country').notNull(),
    raw_material: text('raw_material').notNull(),

    cost_group: text('cost_group'),
    user: text('user'),

    start_date: timestamp('start_date', { mode: 'string' }),
    end_date: timestamp('end_date', { mode: 'string' }).default(
      '2100-01-01T00:00:00Z'
    )
  },
  (table) => [
    unique('duties_commercial_agreements_pk').on(
      table.origin_country,
      table.destination_country,
      table.raw_material,
      table.start_date,
      table.end_date
    )
  ]
);

/* OTHER PARAMETERS */
export const otherParametersTable = pgTable('other_parameters', {
  parameter: text('parameter').primaryKey(),
  value: real('value').notNull(),
  cost_group: text('cost_group').notNull()
});

// Exports de tipos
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

export type DutiesCommercialAgreements =
  typeof dutiesCommercialAgreementsTable.$inferSelect;
export type NewDutiesCommercialAgreements =
  typeof dutiesCommercialAgreementsTable.$inferInsert;

export type OtherParameter = typeof otherParametersTable.$inferSelect;
export type NewOtherParameter = typeof otherParametersTable.$inferInsert;
