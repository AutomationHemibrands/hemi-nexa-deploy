import { getCategories } from '../data/categories/get-categories';
import ProductsViewNewForm from './products-view-new-form';

interface ProductViewNewPageProps {
  duplicateData?: string;
}

// Lógica de destructuración del prod a duplicar
function getInitialDataFromParam(
  param: string | undefined
): Record<string, any> {
  if (!param) return {};

  try {
    const decodedData = decodeURIComponent(param);
    const initialData = JSON.parse(decodedData);
    delete initialData.tech_sku_id;
    return initialData;
  } catch (error) {
    console.error('Error parsing duplicate data:', error);
    return {};
  }
}

export default async function ProductViewNewPage({
  duplicateData
}: ProductViewNewPageProps) {
  const categories = await getCategories();
  const formattedCategories = categories.map((c) => ({
    value: c.id,
    label: c.label
  }));

  const initialData = getInitialDataFromParam(duplicateData);

  return (
    <ProductsViewNewForm
      pageTitle='Create New Product'
      categories={formattedCategories}
      initialData={initialData}
    />
  );
}
