import { getContainerClient } from './azure-storage';

// Saque este helper para normalizar los nombres de los vendor y poder guardar las imagenes como corresponde en el DL

const normalize = (str: string) =>
  str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

// Para casos muy especificos como "san miguel" a "San_Miguel"
const formatToStandard = (str: string) => {
  return str
    .split(/[\s_]+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('_');
};

export async function findCorrectVendorFolder(
  inputVendor: string
): Promise<string> {
  const containerClient = getContainerClient();
  const normalizedInput = normalize(inputVendor);

  const prefix = 'techfiles/APP/SKU_images/';
  // Listamos solo el primer nivel de directorios
  const directories = containerClient.listBlobsByHierarchy('/', { prefix });

  for await (const item of directories) {
    if (item.kind === 'prefix') {
      const folderName = item.name.split('/').filter(Boolean).pop() || '';

      // Si normalizados coinciden (ej: "sanmiguel" === "sanmiguel"),
      // usamos el nombre EXACTO que tiene Azure (ej: "San_Miguel")
      if (normalize(folderName) === normalizedInput) {
        return folderName;
      }
    }
  }

  // FALLBACK: Si no existe, lo formateamos a un estándar probable: "San_Miguel"
  return formatToStandard(inputVendor);
}
