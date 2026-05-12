# Documentación de Componentes Frontend

He diseñado componentes reutilizables utilizando **React** y **TypeScript** para asegurar la consistencia visual y la seguridad de tipos.

## Componentes Principales
* **TaskList**: Se encarga de mapear el array de tareas y renderizar cada una. Consume datos del contexto global.
* **TaskForm**: Formulario controlado para la creación de nuevas tareas. Gestiona sus propios estados de input antes de enviarlos a la API.
* **Layout**: Componente de orden superior que define la estructura básica de la página (Header, Main, Footer).

## Estilos
Se ha utilizado **Tailwind CSS** para aplicar estilos mediante clases de utilidad, lo que facilita el mantenimiento y asegura que la aplicación sea **responsive**.