import { getCategories } from '@/features/products_view/data/get-categories';

export async function GET() {
  const categories = await getCategories();
  return Response.json(categories);
}
