import { ProductInput } from './product-factory';
import { REQUIRED_FIELDS } from '@/lib/validations/product-required';

// Helper para validar strings requeridos
function validateRequiredString(value: string | null | undefined): boolean {
  if (value === null || value === undefined) return false;
  return String(value).trim().length > 0;
}

/* --- Función de Validación Principal --- */
export function validateProduct(
  product: ProductInput,
  rowIndex: number
): string[] {
  const errors: string[] = [];
  const rowDisplay = rowIndex + 2;
  const msg = (m: string) => `[Row ${rowDisplay}] ${m}`;

  // 1) Determinar qué campos requeridos usar según el status
  const productStatus = String(product.status).toUpperCase();

  const requiredFields =
    REQUIRED_FIELDS[productStatus as keyof typeof REQUIRED_FIELDS] ?? [];

  // 2) Validación de campos obligatorios según el tipo
  for (const field of requiredFields) {
    const value = product[field as keyof ProductInput];
    const fieldName = field.replace(/_/g, ' ').toUpperCase();

    if (typeof value === 'string' || value === null || value === undefined) {
      if (!validateRequiredString(value as any)) {
        errors.push(
          msg(`The field '${fieldName}' is required and cannot be empty.`)
        );
      }
    } else {
      if (value === null || value === undefined) {
        errors.push(
          msg(`The field '${fieldName}' is required and cannot be empty.`)
        );
      }
    }
  }

  return errors;
}
