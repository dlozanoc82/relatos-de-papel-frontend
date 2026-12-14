# Relatos de Papel — Front-end

SPA de una librería en línea desarrollada con **React 19**, **TypeScript**, **React Router** y **Tailwind CSS** sobre **Vite**. Actividad 1 de la asignatura *Desarrollo Web: Full Stack* (Máster UNIR).

Los datos se simulan con *mocks* (`src/mocks`): catálogo de libros, usuarios y pedidos. El carrito, la sesión y los pedidos nuevos se guardan en `localStorage`.

## Credenciales de prueba

| Correo | Contraseña |
|---|---|
| santiago@example.com | Santiago123* |
| valentina@example.com | Valentina123* |
| andres@example.com | Andres123* |
| mariana@example.com | Mariana123* |

## Ejecución local

Requisitos: Node.js 20.19+ o 22.12+.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # compila a dist/
npm run preview   # sirve el build de producción
npm run lint
```

## Rutas

| Ruta | Vista | Protegida |
|---|---|---|
| `/` | Landing (vista de acceso) | No |
| `/login` | Inicio de sesión → redirige a `/profile` | No |
| `/books` | Página principal: catálogo con búsqueda por título | No |
| `/books/:id` | Detalle del libro y botón *Añadir al carrito* | No |
| `/checkout` | Resumen y pago simulado | Sí |
| `/profile` | Datos del usuario y últimos 5 pedidos | Sí |
| `/profile/orders/:id` | Detalle de un pedido | Sí |
| `*` | Página no encontrada | No |

Las rutas protegidas pasan por `RouteGuard`, que redirige a `/login` si no hay sesión.

## Estado global y hooks

- **Contextos:** `AuthContext` (sesión), `CartContext` (carrito y drawer), `ThemeContext` (modo claro/oscuro).
- **Custom hooks:** `useBookSearch` (búsqueda con sugerencias sincronizada con la URL), `useCheckoutSummary`, `useLoadMore` (carga progresiva del catálogo), `useAuth`, `useCart` y `useTheme`.

## Estructura

```
src/
  components/   componentes por dominio (cart, catalog, checkout, landing, ui...)
  context/      proveedores de Auth, Cart y Theme
  hooks/        custom hooks
  layouts/      MainLayout (navbar, footer y carrito)
  mocks/        datos de prueba
  pages/        vistas enrutadas
  routes/       AppRouter y RouteGuard
  services/     acceso a mocks y localStorage
  styles/       CSS por componente y página (Tailwind @apply)
```

## Despliegue

Desplegado en **Vercel** (preset Vite, salida `dist`). El archivo `vercel.json` redirige todas las rutas a `index.html` para que React Router funcione al recargar.
