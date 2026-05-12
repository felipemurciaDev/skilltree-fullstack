# Cliente de API y Capa de Red

En el frontend, he centralizado todas las llamadas al backend en un cliente de API tipado ubicado en `src/api/client.ts`.

## Características del Cliente
* **Tipado Fuerte**: Todas las funciones devuelven promesas tipadas con las interfaces definidas en `src/types/index.ts`, lo que evita errores de datos en la UI.
* **Gestión de Estados**: La UI maneja tres estados clave para cada petición: carga (loading), éxito (data) y error (message).
* **Única fuente de verdad**: La aplicación ya no depende de LocalStorage; ahora la API es la encargada de la persistencia de datos.