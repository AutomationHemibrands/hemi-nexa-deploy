'use server';

import { runSqlFile } from '@/lib/db/run-sql-file';

type ImageMode = 'FIRST' | 'SECOND' | 'THIRD' | null;

export async function runPreprocessingScripts(image: ImageMode): Promise<void> {
  // Script condicional según image
  if (image === null || image === 'FIRST') {
    await runSqlFile(
      'src/sql/postgress_public/4_product_view_table_temp_postgres.sql'
    );
  } else if (image === 'SECOND') {
    await runSqlFile(
      'src/sql/postgress_public/4_product_view_table_temp_postgres_img2.sql'
    );
  } else if (image === 'THIRD') {
    await runSqlFile(
      'src/sql/postgress_public/4_product_view_table_temp_postgres_img3.sql'
    );
  }

  // Merge final
  await runSqlFile('src/sql/postgress_public/5_merge_postgres.sql');
}
