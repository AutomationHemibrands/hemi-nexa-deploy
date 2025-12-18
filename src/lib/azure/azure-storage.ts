import {
  BlobServiceClient,
  BlobSASPermissions,
  StorageSharedKeyCredential,
  generateBlobSASQueryParameters
} from '@azure/storage-blob';

const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING!;
const containerName = process.env.AZURE_CONTAINER_NAME!;

// Extraemos credenciales para el token SAS
const extractCredentials = (connStr: string) => {
  const parts = connStr.split(';');
  const accountName = parts
    .find((p) => p.startsWith('AccountName='))
    ?.split('=')[1];
  const accountKey = parts
    .find((p) => p.startsWith('AccountKey='))
    ?.split('=')[1];
  return { accountName, accountKey };
};

export const getContainerClient = () => {
  const blobServiceClient =
    BlobServiceClient.fromConnectionString(connectionString);
  return blobServiceClient.getContainerClient(containerName);
};

export async function generateReadOnlySasUrl(blobName: string) {
  const { accountName, accountKey } = extractCredentials(connectionString);
  if (!accountName || !accountKey)
    throw new Error('Invalid Azure Connection String');

  const sharedKeyCredential = new StorageSharedKeyCredential(
    accountName,
    accountKey
  );
  const containerClient = getContainerClient();
  const blockBlobClient = containerClient.getBlockBlobClient(blobName);

  const expiresOn = new Date();
  expiresOn.setHours(expiresOn.getHours() + 1); // Expira en 1 hora

  const sasToken = generateBlobSASQueryParameters(
    {
      containerName,
      blobName,
      permissions: BlobSASPermissions.parse('r'),
      expiresOn
    },
    sharedKeyCredential
  ).toString();

  return `${blockBlobClient.url}?${sasToken}`;
}
