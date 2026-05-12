# Estructura de Rutas y Navegación

Para la navegación entre las distintas secciones de la aplicación, he utilizado **React Router**.

## Rutas Configuradas
* **`/` (Home)**: Vista principal que muestra el formulario de creación y la lista de tareas activas.
* **`/404`**: Página de error personalizada para rutas no encontradas, mejorando la experiencia del usuario.

## Implementación
He utilizado componentes como `<BrowserRouter>`, `<Routes>` y `<Route>` para definir la jerarquía. La navegación es fluida y no requiere recargar la página, manteniendo el estado global de la aplicación.