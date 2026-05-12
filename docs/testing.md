# Plan de Pruebas y Mejoras

Se han realizado pruebas manuales exhaustivas para garantizar la estabilidad de la aplicación Fullstack.

## Pruebas Realizadas
* **Integración API**: Verificación de que los datos guardados en el servidor se reflejan correctamente en la interfaz.
* **Validación de Formularios**: Control de errores cuando se intenta enviar una tarea vacía.
* **Responsividad**: Pruebas en diferentes tamaños de pantalla (móvil, tablet, escritorio) usando Tailwind CSS.

## Bugs Corregidos
* Se corrigió un error de CORS que impedía al frontend comunicarse con el backend en el puerto 3000.
* Se ajustó el tipado de TypeScript para evitar errores de "undefined" al cargar la lista por primera vez.