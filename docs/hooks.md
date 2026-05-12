# Gestión de Estado y Hooks

La aplicación hace un uso intensivo de los hooks oficiales de React para gestionar el ciclo de vida y el flujo de datos.

## Hooks Utilizados
* **useState**: Para manejar el estado de los formularios y la lista local de tareas.
* **useEffect**: Para disparar la petición inicial a la API cuando se carga la aplicación.
* **useContext**: Para acceder al `TaskContext` sin necesidad de pasar props manualmente (prop-drilling).

## Custom Hooks
He creado un hook personalizado llamado `useTasks` para simplificar el acceso al contexto global, proporcionando una interfaz limpia para obtener las tareas y la función de creación.