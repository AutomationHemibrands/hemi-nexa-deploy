import { ProductInput } from './product-factory';
import { REQUIRED_FIELDS } from '@/lib/validations/product-required';

// Helper para validar que una cadena no sea nula, indefinida o una cadena vacía (después de trim).
function validateRequiredString(value: string | null | undefined): boolean {
  if (value === null || value === undefined) {
    return false;
  }
  return String(value).trim().length > 0;
}

// Helper
/* function validateProductName(name: string | null): boolean {
  if (!name) return false;

  const lowerCaseName = name.toLowerCase().trim();
  if (lowerCaseName === 'validacion') {
    return false;
  }
  return true;
} */

/* --- Función de Validación Principal --- */
export function validateProduct(
  product: ProductInput,
  rowIndex: number
): string[] {
  const errors: string[] = [];
  const rowDisplay = rowIndex + 2;
  const msg = (m: string) => `[Fila ${rowDisplay}] ${m}`;

  // Validacion de nombre
  /* if (product.label && !validateProductName(product.label)) {
    errors.push(msg("No se puede tener un producto con el nombre 'validacion'"));
  } */

  // Validación de campos obligatorios
  for (const field of REQUIRED_FIELDS.ACTIVE) {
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
