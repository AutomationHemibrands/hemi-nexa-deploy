
======================================================================================================================================
======================================================================================================================================

➡️ Pasos para setear el template:

1. git clone del template (en este caso el de hemis)
2. pnpm i para instalar dependencias
3. Crear un .env local clonando el de .env.example.txt y agregando la URI que te proveerá el lider del equipo
4. Eliminar la carpeta de drizzle y ejecutar los siguientes comandos:
5. `npx drizzle-kit generate` y luego `npx drizzle-kit migrate`
6. pnpm dev y debería estar todo corriendo y la db guardando data

7. CADA VEZ QUE SE AGREGUE UNA NUEVA SECCION CON UNA NUEVA TABLA, se debe migrar la DB asi:
- Borra la carpeta drizzle de la raiz del proyecto
- Ejecuta `npx drizzle-kit generate`
- Ejecuta `npx drizzle-kit migrate`
- Y si falla, ejecuta `npx drizzle-kit push`


======================================================================================================================================
======================================================================================================================================


➡️ Guia de replicamiento de secciones para el template

1. Creamos la nueva ruta de la seccion a crear en /app -> para products, por ejemplo:
- /dashboard/product/page.tsx -> Tenemos headers, opciones (como add prod) y la view de productos (<ProductListPage />).
- Dentro de la <ProductListPage /> llamamos <ProductTable>, que a su vez llama a <DataTable table={table} totalItems={totalItems} />;
- <DataTable table={table} totalItems={totalItems} /> es GENERICO, por lo que renderizará aquello que le pasemos como parametro
- Cada componente mencionado implementa el uso de server actions. Cada action asociada se encontrará en la carpeta de /features/product/actions.
- Tomando esto de ejemplo, hacemos lo mismo para nuestra nueva seccion


2. Creamos la carpeta de /features de la seccion que estamos creando 
- Replicamos las carpetas /actions, /components, /data y /components/tables (si la hay)


3. Desde la raíz de la ruta del componente nuevo, atravesar components hasta llegar a la data-table:

import { DataTable } from '@/components/ui/table/data-table';

export function ProductTable<TData, TValue>({
  data,
  totalItems,
  columns
}: ProductTableParams<TData, TValue>) { ... }

- Copiar la carpeta dedicada a las tablas por completo (features/products/product-tables por ejemplo) y pegar en la misma locacion de la nueva ruta a crear 
- Y desde acá, empezar a replicar y adaptar cada funcionalidad subiendo niveles cada vez que se resuelve algo 


4. Replicar y adaptar funcionalidades 
- En nuestro caso, primero actualizamos el delete de las row action (/product-tables), despues GET de /data para los items, despues las funcionalidades HTTP en /actions, etc


5. Ademas de replicar la action, replicar el SCHEMA para CADA archivo replicado (delete, get, delete-schema, get-schema)
- ADEMAS, tener ya declarado en /costants los tipos y schemas del nuevo tipo de dato que es la base de la ruta a crear 


6. ACTUALIZAR EN LA RAIZ de la ruta la table nueva
- En el punto 5 adaptamos cada funcionalidad o tipo de dato a la ruta nueva. La /table tambien debe actualizarse.
- Por ejemplo, revisar las product-table y la hts-table y verás como cada una tiene su nombre: <ProductTable /> -> <HTSTable />


7. Ahora, con todos los componentes, funcionalidades y tipos nuevos creados y sin errores, correr: npx drizzle-kit generate 
-> Obtendremos una salida como:

No config path provided, using default 'drizzle.config.ts'
Reading config file 'C:\Users\valen\Desktop\Hemisphere\next-template\drizzle.config.ts'
2 tables
hts_codes 11 columns 0 indexes 0 fks
products_table 9 columns 1 indexes 0 fks
[✓] Your SQL migration file ➜ drizzle\0002_complex_warbird.sql 🚀

8. Por ultimo, corremos: - npx drizzle-kit migrate 
- Obteniendo: 
No config path provided, using default 'drizzle.config.ts'
Reading config file 'C:\Users\valen\Desktop\Hemisphere\next-template\drizzle.config.ts'


9. Iniciamos la app y veremos como ya esta renderizada nuestra nueva seccion! 


10. Consideraciones:

- NO ES LO MISMO ProductListViewPage (TABLA) que ProductViewPage (PAGINA PRODUCTO)

- Las actions tienen todas schemas -> Suele tener GET All, GETbyID, DEL y UpdateByID

- Se recomienda empezar a replicar los componentes desde la raiz e ir adaptando los archivos que importa hasta llegar al final de la ruta 

======================================================================================================================================
======================================================================================================================================
