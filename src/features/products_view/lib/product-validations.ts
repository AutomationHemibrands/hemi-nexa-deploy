import { ValidationError } from '@/lib/errors';
import { ProductViewInput } from './product-factory'; // Importamos la interfaz completa

/* --- Reglas de Validación de Campos --- */

// Valida reglas específicas para el nombre del producto (ej. lista negra de palabras).
// @param name Nombre del producto.
// @returns true si el nombre es válido.

function validateProductName(name: string | null): boolean {
  if (!name) return false;

  const lowerCaseName = name.toLowerCase().trim();
  // Regla de ejemplo mantenida: no permitir la palabra 'validacion'
  if (lowerCaseName === 'validacion') {
    return false;
  }
  return true;
}

// Valida que el precio (MRSP) sea un valor positivo.
// @param mrsp Precio de venta sugerido (MRSP).
// @returns true si el precio es mayor o igual a cero.
function validateProductPrice(mrsp: number | null): boolean {
  // Si es nulo, asumimos que es opcional y válido. Si tiene valor, debe ser >= 0.
  return mrsp === null || mrsp === undefined || mrsp >= 0;
}

/**
 * Valida que los campos de costos FOB y EXW no sean negativos si están presentes.
 * @param value Valor del costo.
 * @returns true si el valor es nulo o mayor/igual a cero.
 */
function validateCostValue(value: number | null): boolean {
  return value === null || value === undefined || value >= 0;
}

/* --- Función de Validación Principal --- */

/**
 * Ejecuta validaciones de negocio en el objeto completo del producto antes de la inserción.
 * Lanza un ValidationError si alguna regla es violada.
 * * @param product Objeto con todos los campos del producto (ProductViewInput).
 */
export function validateProduct(product: ProductViewInput): void {
  // 1. Validación del Nombre
  if (product.label && !validateProductName(product.label)) {
    throw new ValidationError(
      "No se puede tener un producto con el nombre 'validacion'"
    );
  }

  // 2. Validación de Precios y Costos
  if (!validateProductPrice(product.mrsp)) {
    throw new ValidationError('El precio MRSP no puede ser negativo.');
  }

  if (!validateCostValue(product.fob_current_cost_value)) {
    throw new ValidationError('El costo FOB actual no puede ser negativo.');
  }

  if (!validateCostValue(product.exw_current_cost_value)) {
    throw new ValidationError('El costo EXW actual no puede ser negativo.');
  }

  if (!validateCostValue(product.ddp_current_cost_value)) {
    throw new ValidationError('El costo DDP actual no puede ser negativo.');
  }

  // 3. Validación de Dimensiones y Pesos (Ejemplo: el peso no puede ser negativo)
  if (!validateCostValue(product.product_weight_kg)) {
    throw new ValidationError(
      'El peso del producto (kg) no puede ser negativo.'
    );
  }

  // Agrega más validaciones de negocio aquí según tus requisitos.
}
