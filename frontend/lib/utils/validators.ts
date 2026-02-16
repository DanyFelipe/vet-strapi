/**
 * Funciones de validación
 */

/**
 * Valida formato de email
 */
export function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Valida formato de contraseña
 * Mínimo 8 caracteres, al menos un número
 */
export function isValidPassword(password: string): boolean {
    const hasNumber = /\d/.test(password);
    const hasMinLen = password.length >= 8;
    return hasNumber && hasMinLen;
}

/**
 * Valida formato de teléfono colombiano
 * Acepta: +57 3XX XXX XXXX, 3XXXXXXXXX
 */
export function isValidPhone(phone: string): boolean {
    const phoneRegex = /^(\+57)?3\d{9}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
}

/**
 * Valida que una URL sea válida
 */
export function isValidURL(url: string): boolean {
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
}

/**
 * Valida que un string no esté vacío (sin espacios)
 */
export function isNotEmpty(value: string): boolean {
    return value.trim().length > 0;
}

/**
 * Valida que contenga solo letras y espacios
 */
export function isOnlyLetters(value: string): boolean {
    return /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(value);
}

/**
 * Valida que contenga solo números
 */
export function isOnlyNumbers(value: string): boolean {
    return /^\d+$/.test(value);
}

/**
 * Valida peso en kilogramos
 * - Debe ser número
 * - Mayor que 0
 * - Menor o igual al máximo permitido
 */
export function isValidWeightKg(
  weight: number,
  maxKg: number = 30
): boolean {
  if (typeof weight !== "number") return false;
  if (isNaN(weight)) return false;

  return weight > 0 && weight <= maxKg;
}

/**
 * Valida que el archivo sea una imagen permitida
 */
export function isValidImageType(
  file: File,
  allowedTypes: string[] = ["image/jpeg", "image/png", "image/webp"]
): boolean {
  return allowedTypes.includes(file.type);
}

/**
 * Valida tamaño máximo de imagen
 * maxSizeMB por defecto: 5MB
 */
export function isValidImageSize(
  file: File,
  maxSizeMB: number = 5
): boolean {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return file.size <= maxSizeBytes;
}

/**
 * Valida imagen completa:
 * - Tipo permitido
 * - Tamaño permitido
 */
export function isValidImage(
  file: File,
  options?: {
    maxSizeMB?: number;
    allowedTypes?: string[];
  }
): boolean {
  const {
    maxSizeMB = 5,
    allowedTypes = ["image/jpeg", "image/png", "image/webp"],
  } = options || {};

  return (
    isValidImageType(file, allowedTypes) &&
    isValidImageSize(file, maxSizeMB)
  );
}
