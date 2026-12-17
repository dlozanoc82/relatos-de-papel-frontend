# Relatos de Papel · Frontend

**Universidad Internacional de La Rioja (UNIR)**

Máster Universitario en Ingeniería de Software y Sistemas Informáticos

*Desarrollo Web: Full Stack* · Actividad 1

Relatos de Papel es una aplicación de página única (SPA) que reproduce el proceso de compra en una librería en línea. El usuario puede explorar libros físicos y digitales, consultar sus fichas, gestionar el carrito y revisar los pedidos desde su perfil.

## Grupo de trabajo

- Carlos Andres Jaramillo Pacheco
- Jose del Carmen Canchucaja Vilchez
- Daniel Alexander Lozano Cardoso
- Eros Jose Adarraga Jiménez
- Daniel Esteban Gutierrez Rodriguez

## Contexto académico y alcance

Esta primera actividad desarrolla el frontend de **Relatos de Papel**, la librería en línea del proyecto transversal del máster. El objetivo es aplicar los fundamentos de HTML, CSS y JavaScript con React a un recorrido de compra que comienza en el catálogo y termina en el historial de pedidos.

La actividad se limita al cliente web. Los [datos de prueba (*mocks*)](src/mocks) proporcionan el catálogo, las cuentas existentes y los pedidos iniciales. Esto permite probar el inicio de sesión y la compra sin implementar un registro de usuarios, un backend ni una base de datos.

El [catálogo de prueba](src/mocks/books.mock.js) contiene **500 libros**, de los cuales 350 son físicos y 150 digitales. La aplicación distingue ambos formatos al calcular cantidades, subtotales y el importe final en pesos colombianos (COP).

> La autenticación y el pago son simulados. Los pedidos creados durante las pruebas se conservan en el navegador y no generan cobros reales.

## Funcionalidades y navegación

| Ruta | Vista | Acceso |
| --- | --- | --- |
| `/` | Página de acceso (*landing*) con novedades, recomendaciones y colecciones | Público |
| `/books` | Página principal del catálogo con búsqueda por título y ordenación por precio o título | Público |
| `/books/:id` | Ficha del libro con sinopsis, datos bibliográficos, formato y precio | Público |
| `/login` | Inicio de sesión con una cuenta de prueba | Público |
| `/checkout` | Resumen de compra por formato y confirmación del pago simulado | Con sesión |
| `/profile` | Datos personales del usuario | Con sesión |
| `/profile?tab=orders` | Historial de los cinco pedidos más recientes | Con sesión |
| `/profile/orders/:id` | Detalle de los productos, cantidades, importes y estado del pedido | Con sesión |
| `*` | Página no encontrada | Público |

### Reglas de búsqueda y compra

- La barra superior busca únicamente por título y muestra hasta cuatro sugerencias a partir del segundo carácter. La búsqueda ignora mayúsculas y tildes, por lo que `/books?q=cien+anos` permite encontrar *Cien años de soledad*.
- Cada [tarjeta del catálogo](src/components/books/BookCard.tsx) abre la [ficha del libro](src/pages/BookDetailPage.tsx). Solo desde esa vista se puede añadir un título al carrito.
- El [carrito lateral](src/components/cart/CartDrawer.tsx) se puede abrir desde el catálogo y la ficha. Permite eliminar libros, modificar la cantidad de ejemplares físicos y continuar la compra. Cada título digital admite una sola unidad.
- Se puede preparar el carrito sin iniciar sesión. Si el usuario intenta acceder a la compra, al perfil o al detalle de un pedido sin autenticarse, la aplicación lo dirige a `/login`.

### Diferencias respecto al enunciado

| Flujo | Pauta de la actividad | Comportamiento actual |
| --- | --- | --- |
| Inicio de sesión | Abrir el perfil tras la autenticación. | El [formulario](src/components/auth/LoginForm.tsx) abre el perfil, salvo si el usuario llega desde la compra. En ese caso, vuelve a `/checkout` para retomarla. |
| Pago satisfactorio | Mostrar `window.alert`, vaciar el carrito y redirigir automáticamente al catálogo, en ese orden. | La [vista de compra](src/pages/CheckoutPage.tsx) registra el pedido, vacía el carrito y muestra un [diálogo de confirmación](src/components/checkout/OrderConfirmationDialog.tsx). El usuario elige entre **Ver mi pedido** y **Seguir comprando**. |

## Ejecución local

Desde la raíz del repositorio, ejecuta los dos primeros comandos para iniciar la aplicación.

```bash
npm install       # Instala las dependencias
npm run dev       # Inicia el servidor de desarrollo en http://localhost:5173
npm run build     # Verifica los tipos con TypeScript y compila en dist/
npm run preview   # Sirve la versión de producción después de compilarla
npm run lint      # Analiza el código con ESLint
```

### Cuentas de prueba

Las cinco cuentas están definidas en [`users.mock.js`](src/mocks/users.mock.js). Cada una permite consultar los pedidos asociados a su usuario.

| Correo electrónico | Contraseña |
| --- | --- |
| `santiago@example.com` | `Santiago123*` |
| `valentina@example.com` | `Valentina123*` |
| `andres@example.com` | `Andres123*` |
| `mariana@example.com` | `Mariana123*` |
| `sebastian@example.com` | `Sebastian123*` |

### Prueba funcional de compra

Este recorrido permite comprobar las reglas de cantidad, el cálculo del total y la persistencia del pedido. Comienza con el carrito vacío y sin sesión activa.

1. Busca *Cien años de soledad* en el catálogo. Abre la ficha, selecciona **Añadir al carrito** y aumenta la cantidad a dos ejemplares.
2. Añade *La maldición del titán* y comprueba que la cantidad permanece en una unidad por ser un libro digital.
3. Selecciona **Continuar compra** e inicia sesión con una de las cuentas de prueba.
4. Comprueba que el resumen muestra **139.800 COP** en libros físicos y **28.900 COP** en digitales, para un total de **168.700 COP**.
5. Selecciona **Realizar pago** y después **Ver mi pedido**. Verifica que el número y el total coincidan con la confirmación y que el carrito esté vacío.
6. Recarga la página y consulta la pestaña **Pedidos** del perfil. El pedido debe seguir disponible.

## Arquitectura del frontend

La interfaz se construye con **React 19** y **TypeScript**. Los componentes describen la estructura HTML mediante JSX en archivos `.tsx`. Los [estilos](src/styles) combinan CSS y **Tailwind CSS**. **Vite** proporciona el servidor de desarrollo y genera los archivos de producción.

### Aplicación de los conceptos de React

| Concepto de la actividad | Ejemplo en el proyecto |
| --- | --- |
| Componentes funcionales con JSX (mínimo 10) | El [catálogo](src/components/catalog) reúne cinco componentes y el [carrito](src/components/cart) otros seis. Por ejemplo, `CartDrawer` compone la cabecera, los artículos y el resumen de compra. |
| `useState` | [`LoginForm`](src/components/auth/LoginForm.tsx) mantiene el correo, la contraseña y el mensaje de error mientras el usuario completa el formulario. |
| `useEffect` | [`CartProvider`](src/context/cart/CartProvider.tsx) guarda el carrito en `localStorage` cuando cambia su contenido. |
| `useContext` | [`useCart`](src/hooks/useCart.ts) lee `CartContext` para que la ficha, el carrito y la página de compra compartan los mismos artículos. |
| Hook personalizado | [`SearchBar`](src/components/search/SearchBar.tsx) delega en [`useBookSearch`](src/hooks/useBookSearch.ts) la búsqueda de coincidencias y el control de las sugerencias. |
| React Router (mínimo 4 rutas) | [`AppRouter`](src/routes/AppRouter.tsx) define siete rutas de contenido, cuatro públicas y tres protegidas, además de la vista para direcciones desconocidas. |

### Estructura del proyecto

```text
src/
├── assets/       Imágenes de portadas, colecciones y banners
├── components/   Componentes de interfaz agrupados por funcionalidad
├── constants/    Opciones del catálogo, límites y claves de almacenamiento
├── context/      Contextos y proveedores de sesión, carrito y tema
├── hooks/        Lógica reutilizable de búsqueda, catálogo y compra
├── layouts/      Estructura común de las páginas
├── mocks/        Catálogo, usuarios y pedidos de prueba
├── pages/        Vistas asociadas a las rutas
├── routes/       Definición de rutas y control de acceso
├── services/     Acceso a los datos y persistencia local
├── styles/       Estilos globales, de página y de componente
├── types/        Tipos de libros, usuarios, carrito y pedidos
├── utils/        Búsqueda, ordenación y formato de fechas e importes
├── App.tsx       Componente raíz de la aplicación
└── main.tsx      Punto de entrada e inicialización de los proveedores
```

[`AppRouter`](src/routes/AppRouter.tsx) organiza las vistas dentro de [`MainLayout`](src/layouts/MainLayout.tsx), que comparte la barra de navegación, el pie de página y el carrito lateral. [`RouteGuard`](src/routes/RouteGuard.tsx) comprueba la sesión antes de mostrar las vistas protegidas.

### Estado compartido y persistencia

Los proveedores se inicializan en [`main.tsx`](src/main.tsx). Los componentes acceden al estado mediante los siguientes *hooks*.

| Contexto | Hook | Responsabilidad |
| --- | --- | --- |
| `AuthContext` | `useAuth` | Identificar al usuario, recuperar la sesión y cerrarla. |
| `CartContext` | `useCart` | Gestionar el carrito lateral, las cantidades y el subtotal. |
| `ThemeContext` | `useTheme` | Alternar entre los temas claro y oscuro y conservar la preferencia. |

La aplicación guarda en `localStorage` el identificador del usuario, el carrito, el tema y los pedidos nuevos. El [servicio de pedidos](src/services/orderService.ts) combina los registros locales con los de prueba y filtra el historial por usuario. Borrar los datos del sitio elimina los cambios locales y conserva los datos de prueba incluidos en el proyecto.

### Hooks de catálogo y compra

- [`useBookSearch`](src/hooks/useBookSearch.ts) gestiona las sugerencias y sincroniza la búsqueda con el parámetro `q` de la URL.
- [`useLoadMore`](src/hooks/useLoadMore.ts) muestra los primeros 20 resultados y permite ampliar la lista en grupos de 10.
- [`useCheckoutSummary`](src/hooks/useCheckoutSummary.ts) agrupa los artículos por formato y calcula las cantidades y los importes del resumen.

## Despliegue

El proyecto se despliega en **Vercel** con la configuración de Vite y `dist/` como directorio de salida. La regla de reescritura de [`vercel.json`](vercel.json) sirve `index.html` para que React Router resuelva las rutas al abrir un enlace directo o recargar la página.
