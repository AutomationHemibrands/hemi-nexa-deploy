
### Template Next.js

##### ➡️ Pasos para setear el template:

1. `git clone https://github.com/urbs-data/next-template.git`
2. `pnpm install` para instalar dependencias (adentro del proyecto)
3. Crear un `.env` local clonando el de `.env.example.txt` y agregando la URI que te proveerá el lider del equipo
4. Elimina la carpeta de drizzle y ejecuta los siguientes comandos:
- `npx drizzle-kit generate`
- Luego `npx drizzle-kit migrate` 
- (Si falla migrate, ejecuta `npx drizzle-kit push`) 
- Fundamental la conexion a la VPN de la DB si es que se requiere
6. `pnpm dev` para levantar el dev y usar el template
7. Posee registro con la librería Clerk, por lo que debes crearte una cuenta, activarla para obtener las key para el `.env` y asi acceder al dashboard de personalización de la autenticación de tu app.
8. Se recomienda crear las nuevas secciones siguiendo de ejemplo el `/products` que ya posee todas las funcionalidades implementadas. Además, el sidenav se puede editar para agregar los links a las nuevas rutas (este está en `/constants/data.ts`).


---


##### ➡️ Guia de replicamiento de secciones para el template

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


---


##### ➡️ Guia de replicamiento de filtrado y parametros

1. Page.tsx principal -> 
- Ajustar los searchParamas al componente a editar / crear
- Llamar a <ComponentFilters> y crearlo

2. searchparams.ts ->  cambiar nombre de la fun, serialize y sus 2 var que exporta
InlandParameterFilters, inlandParameterSearchParamsCache y serializeInlandParameterParams

3. ejemplo-list-page.tsx -> copiar y pegar parametros y adaptar con la params de la entidad
4. get-component -> adaptar a la tabla de la entidad y sus atributos
5. Acomodar schema del get para que tome columns, id, etc.
